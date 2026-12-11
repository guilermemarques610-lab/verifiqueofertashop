-- Isolated integration checks: no provider requests; every fixture is rolled back.
BEGIN;
INSERT INTO public.pix_orders(id,amount,items,customer,session_id,provider,charge_id,payment_creation_state,purchase_role,vantra_enabled,vantra_permission,campaign_params,vantra_items)
VALUES('00000000-0000-4000-8000-000000000901',47.90,'[{"id":"main","title":"Produto principal","price":39.90,"quantity":1},{"id":"bump","title":"Extra","price":8,"quantity":1}]','{}','vantra-isolated-test','hidefy','EXACT_gateway-test-901','ready','front',true,'{"permitted":true,"matching":false,"choice":"regional","region":"BR"}','{"utm_campaign":"teste_vantra","ttclid":"TESTE_123"}','[{"role":"front","amount":39.90},{"role":"order_bump","amount":8}]');
DO $$ BEGIN
  IF (SELECT count(*) FROM public.vantra_deliveries WHERE order_id='00000000-0000-4000-8000-000000000901' AND status='pending')<>1 THEN RAISE EXCEPTION 'Pending must be queued once at Pix creation'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.vantra_deliveries WHERE order_id='00000000-0000-4000-8000-000000000901' AND payload->>'transaction_id'='EXACT_gateway-test-901' AND payload->>'schema'='vantra.checkout.v1' AND (payload->>'amount')::numeric=47.90 AND payload->>'ttclid'='TESTE_123' AND NOT payload ? 'customer') THEN RAISE EXCEPTION 'Exact ID, amount, attribution and matching gate must hold'; END IF;
END $$;
UPDATE public.pix_orders SET status='pago' WHERE id='00000000-0000-4000-8000-000000000901';
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.vantra_deliveries WHERE order_id='00000000-0000-4000-8000-000000000901' AND status='paid') THEN RAISE EXCEPTION 'Unverified payment must not queue a paid sale'; END IF;
END $$;
UPDATE public.pix_orders SET payment_verified_at='2026-12-11T02:46:00Z',paid_at='2026-12-11T02:46:00Z' WHERE id='00000000-0000-4000-8000-000000000901';
UPDATE public.pix_orders SET status='pago' WHERE id='00000000-0000-4000-8000-000000000901';
DO $$ BEGIN
  IF (SELECT count(*) FROM public.vantra_deliveries WHERE order_id='00000000-0000-4000-8000-000000000901' AND status='paid')<>1 THEN RAISE EXCEPTION 'Verified payment must queue exactly one paid sale'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.vantra_deliveries WHERE order_id='00000000-0000-4000-8000-000000000901' AND status='paid' AND (SELECT sum((item->>'amount')::numeric) FROM jsonb_array_elements(payload->'items') item)=47.90) THEN RAISE EXCEPTION 'Consolidated parts must equal the full Pix amount'; END IF;
END $$;
UPDATE public.pix_orders SET vantra_enabled=false WHERE id='00000000-0000-4000-8000-000000000901';
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.claim_vantra_deliveries('00000000-0000-4000-8000-000000000901')) THEN RAISE EXCEPTION 'Withdrawal must block queued retries'; END IF;
END $$;
ROLLBACK;