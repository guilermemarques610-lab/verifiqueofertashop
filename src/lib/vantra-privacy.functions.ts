import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { trackingAccessMatches } from "./order-tracking";

/** Only the holder of each order's private capability can withdraw its advertising permission. */
export const withdrawVantraPermission = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.array(z.object({
    id: z.string().uuid(), trackingToken: z.string().regex(/^[a-f0-9]{64}$/),
  })).max(40).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    for (const entry of data) {
      const { data: order, error } = await supabaseAdmin.from("pix_orders")
        .select("tracking_access_hash,vantra_permission").eq("id", entry.id).maybeSingle();
      if (error) throw new Error("Não foi possível atualizar a escolha de publicidade.");
      if (!order || !await trackingAccessMatches(entry.trackingToken, order.tracking_access_hash)) continue;
      const old = z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])).catch({}).parse(order.vantra_permission);
      const { error: updateError } = await supabaseAdmin.from("pix_orders").update({
        vantra_enabled: false,
        vantra_permission: { ...old, permitted: false, withdrawn_at: new Date().toISOString() },
      }).eq("id", entry.id);
      if (updateError) throw new Error("Não foi possível atualizar a escolha de publicidade.");
    }
    return { ok: true };
  });