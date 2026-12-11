import { readText } from "@/lib/payment-response";
import { testSupabaseClient } from "@/test/supabase-mock";
import { test } from "vitest";
import assert from "node:assert/strict";
import { deliverVantra } from "./vantra-delivery.server";
import { vantraDeliveryTimeoutMs } from "./vantra-model";
const permittedOrderQuery = () => ({ eq: () => ({ maybeSingle: async () => ({
  data: { vantra_enabled: true, vantra_permission: { permitted: true } }, error: null,
}) }) });
test("slow provider endpoint still confirms delivery instead of blocking the queue",async()=>{
  const original=globalThis.fetch; const saved:Record<string,unknown>[]=[];
  const row={id:"slow-delivery",order_id:"slow-order",attempts:0,payload:{transaction_id:"EXACT_gateway-slow",status:"paid",amount:79.9,currency:"BRL"}};
  const client={rpc:async()=>({data:[row],error:null}),from:()=>({select:permittedOrderQuery,update:(value:Record<string,unknown>)=>{saved.push(value);return{eq:()=>({eq:async()=>({error:null})})};}})};
  try {
    globalThis.fetch=async()=>{await new Promise(resolve=>setTimeout(resolve,3000));return new Response('{"ok":true}',{status:200});};
    await deliverVantra(testSupabaseClient(client),"https://vantratrack.com/test");
    assert.equal(typeof saved[0]?.["delivered_at"],"string");assert.equal(saved[0]?.["next_attempt_at"],undefined);
    assert.ok(vantraDeliveryTimeoutMs>3000);
  } finally {globalThis.fetch=original;}
});
test("failed webhook is saved for retry and success is acknowledged without changing transaction ID",async()=>{
  const original=globalThis.fetch; const saved:Record<string,unknown>[]=[]; let sent:Record<string,unknown>={};
  const row={id:"delivery",order_id:"retry-order",attempts:2,payload:{transaction_id:"EXACT_gateway-123",status:"pending",amount:47.9,currency:"BRL"}};
  const client={rpc:async()=>({data:[row],error:null}),from:()=>({select:permittedOrderQuery,update:(value:Record<string,unknown>)=>{saved.push(value);return{eq:()=>({eq:async()=>({error:null})})};}})};
  try {
    globalThis.fetch=async(_url,options)=>{sent=JSON.parse(readText(options?.body));return new Response(null,{status:503});};
    await deliverVantra(testSupabaseClient(client),"https://vantratrack.com/test");
    assert.equal(sent["transaction_id"],"EXACT_gateway-123");assert.equal(sent["amount"],47.9);assert.equal(saved[0]?.["delivered_at"],undefined);assert.equal(typeof saved[0]?.["next_attempt_at"],"string");
    globalThis.fetch=async()=>new Response(null,{status:204});
    await deliverVantra(testSupabaseClient(client),"https://vantratrack.com/test");
    assert.equal(typeof saved[1]?.["delivered_at"],"string");
  } finally {globalThis.fetch=original;}
});test("delivery uses a redirect mode the Worker runtime accepts and never treats a redirect as delivered",async()=>{
  const original=globalThis.fetch; const saved:Record<string,unknown>[]=[]; let mode:string|undefined;
  const row={id:"redirect-delivery",order_id:"redirect-order",attempts:0,payload:{transaction_id:"EXACT_gateway-r",status:"paid",amount:79.9,currency:"BRL"}};
  const client={rpc:async()=>({data:[row],error:null}),from:()=>({select:permittedOrderQuery,update:(value:Record<string,unknown>)=>{saved.push(value);return{eq:()=>({eq:async()=>({error:null})})};}})};
  try {
    globalThis.fetch=async(_url,options)=>{mode=options?.redirect;if(mode==="error")throw new TypeError("Invalid redirect value");return new Response(null,{status:302,headers:{location:"https://example.com"}});};
    await deliverVantra(testSupabaseClient(client),"https://vantratrack.com/test");
    assert.equal(mode,"manual");assert.equal(saved[0]?.["delivered_at"],undefined);assert.equal(typeof saved[0]?.["next_attempt_at"],"string");
  } finally {globalThis.fetch=original;}
});
test("a withdrawal after claiming blocks a delayed sale before any request", async () => {
  const original = globalThis.fetch;
  let requests = 0;
  const client = {
    rpc: async () => ({ data: [{ id: "revoked", order_id: "revoked-order", payload: {}, attempts: 1 }], error: null }),
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({
      data: { vantra_enabled: false, vantra_permission: { permitted: true, withdrawn_at: "2026-12-11T02:46:00Z" } }, error: null,
    }) }) }) }),
  };
  try {
    globalThis.fetch = async () => { requests++; return new Response(null, { status: 204 }); };
    await deliverVantra(testSupabaseClient(client), "https://vantratrack.com/test");
    assert.equal(requests, 0);
  } finally { globalThis.fetch = original; }
});
