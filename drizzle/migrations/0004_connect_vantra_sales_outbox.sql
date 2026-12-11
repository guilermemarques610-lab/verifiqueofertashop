ALTER TABLE public.pix_orders ADD COLUMN vantra_permission jsonb NOT NULL DEFAULT '{}'::jsonb;
CREATE INDEX IF NOT EXISTS vantra_delivery_due_idx ON public.vantra_deliveries(next_attempt_at,created_at) WHERE delivered_at IS NULL;
CREATE OR REPLACE FUNCTION public.enqueue_vantra_order_status() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE sale_status text; product jsonb; payload jsonb;
BEGIN
  IF NOT NEW.vantra_enabled OR NEW.vantra_permission->>'permitted' IS DISTINCT FROM 'true' OR NEW.vantra_permission ? 'withdrawn_at' OR NEW.charge_id IS NULL OR NEW.charge_id='' THEN RETURN NEW; END IF;
  IF NEW.status='pago' AND NEW.payment_verified_at IS NOT NULL THEN sale_status:='paid';
  ELSIF NEW.status IN ('cancelado','cancelled','canceled','expirado','expired','recusado','rejected','failed') THEN sale_status:='cancelled';
  ELSIF NEW.status IN ('pending','pendente') AND NEW.payment_creation_state='ready' THEN sale_status:='pending';
  ELSE RETURN NEW; END IF;
  SELECT entry.item INTO product FROM jsonb_array_elements(NEW.items) WITH ORDINALITY AS entry(item,position)
    LEFT JOIN LATERAL (SELECT NEW.vantra_items->((entry.position-1)::integer)->>'role' AS role) part ON true
    ORDER BY CASE WHEN part.role='order_bump' THEN 1 ELSE 0 END,entry.position LIMIT 1;
  payload:=jsonb_build_object('schema','vantra.checkout.v1','event_id',NEW.id::text||':'||sale_status,'transaction_id',NEW.charge_id,'status',sale_status,'amount',NEW.amount,'currency','BRL','purchase_role',coalesce(NEW.purchase_role,'front'),'product_id',coalesce(product->>'id',''),'product_name',coalesce(product->>'title',''));
  IF sale_status='paid' THEN payload:=payload||jsonb_build_object('paid_at',NEW.paid_at); END IF;
  IF NEW.offer_index IS NOT NULL THEN payload:=payload||jsonb_build_object('offer_index',NEW.offer_index); END IF;
  IF NEW.parent_transaction_id IS NOT NULL THEN payload:=payload||jsonb_build_object('parent_transaction_id',NEW.parent_transaction_id); END IF;
  IF NEW.vantra_items IS NOT NULL THEN payload:=payload||jsonb_build_object('items',NEW.vantra_items); END IF;
  IF NEW.vantra_permission->>'matching'='true' AND NEW.vantra_permission->>'choice'='granted' THEN payload:=payload||jsonb_build_object('customer',jsonb_strip_nulls(jsonb_build_object('email',coalesce(NEW.email,NEW.customer->>'email'),'phone',NEW.customer->>'telefone'))); END IF;
  payload:=payload||jsonb_strip_nulls(jsonb_build_object('utm_source',NEW.campaign_params->>'utm_source','utm_medium',NEW.campaign_params->>'utm_medium','utm_campaign',NEW.campaign_params->>'utm_campaign','utm_content',NEW.campaign_params->>'utm_content','utm_term',NEW.campaign_params->>'utm_term','ttclid',NEW.campaign_params->>'ttclid'));
  INSERT INTO public.vantra_deliveries(order_id,transaction_id,status,payload) VALUES(NEW.id,NEW.charge_id,sale_status,payload) ON CONFLICT(order_id,status) DO NOTHING;
  RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.enqueue_vantra_order_status() FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.enqueue_vantra_order_status() TO service_role;
CREATE TRIGGER vantra_order_status AFTER INSERT OR UPDATE OF charge_id,status,payment_creation_state,payment_verified_at ON public.pix_orders FOR EACH ROW EXECUTE FUNCTION public.enqueue_vantra_order_status();
CREATE OR REPLACE FUNCTION public.claim_vantra_deliveries(_order_id uuid DEFAULT NULL) RETURNS SETOF public.vantra_deliveries LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$
UPDATE public.vantra_deliveries SET locked_until=now()+interval '2 minutes',attempts=attempts+1 WHERE id IN (
  SELECT d.id FROM public.vantra_deliveries d JOIN public.pix_orders p ON p.id=d.order_id
  WHERE p.vantra_enabled AND p.vantra_permission->>'permitted'='true' AND NOT p.vantra_permission ? 'withdrawn_at'
    AND d.delivered_at IS NULL AND d.next_attempt_at<=now() AND (d.locked_until IS NULL OR d.locked_until<now()) AND (_order_id IS NULL OR d.order_id=_order_id)
    AND NOT EXISTS(SELECT 1 FROM public.vantra_deliveries earlier WHERE earlier.order_id=d.order_id AND earlier.delivered_at IS NULL AND (earlier.created_at,earlier.id)<(d.created_at,d.id))
  ORDER BY d.created_at,d.id LIMIT 20 FOR UPDATE OF d SKIP LOCKED
) RETURNING *; $$;
REVOKE ALL ON FUNCTION public.claim_vantra_deliveries(uuid) FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.claim_vantra_deliveries(uuid) TO service_role;