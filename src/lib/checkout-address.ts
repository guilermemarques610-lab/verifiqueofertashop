import { z } from "zod";
export const addressFields = ["nome", "telefone", "email", "cep", "estado", "cidade", "bairro", "endereco", "numero", "complemento", "cpf"] as const;
export type AddressField = typeof addressFields[number];
export type CheckoutAddress = Record<AddressField, string>;
const key = "lar-checkout-address-v1";
let fallback: CheckoutAddress | null = null;

type AddressStorage = Pick<Storage, "getItem" | "setItem">;

export function parseCheckoutAddress(raw: string | null): CheckoutAddress | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || !addressFields.every(field => typeof value[field] === "string")) return null;
    return z.object({ nome: z.string(), telefone: z.string(), email: z.string(), cep: z.string(), estado: z.string(), cidade: z.string(), bairro: z.string(), endereco: z.string(), numero: z.string(), complemento: z.string(), cpf: z.string() }).parse(value);
  } catch { return null; }
}

export function readCheckoutAddress(storage?: AddressStorage): CheckoutAddress | null {
  try {
    const target = storage ?? (typeof window === "undefined" ? null : window.sessionStorage);
    if (target) return parseCheckoutAddress(target.getItem(key));
  } catch { /* Storage may be blocked; navigation still preserves the address. */ }
  return fallback ? { ...fallback } : null;
}

export function saveCheckoutAddress(address: CheckoutAddress, storage?: AddressStorage): void {
  fallback = { ...address };
  try {
    const target = storage ?? (typeof window === "undefined" ? null : window.sessionStorage);
    target?.setItem(key, JSON.stringify(address));
  } catch { /* Use the in-memory address when session storage is unavailable. */ }
}