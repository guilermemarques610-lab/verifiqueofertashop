import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
export const getAdminData = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: isAdmin, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (roleError || isAdmin !== true) return { authorized: false, orders: [], products: [], revenue: 0 };
  const [{ data: orders, error: ordersError }, { data: products, error: productsError }] = await Promise.all([
    context.supabase.from('pix_orders').select('id,status,amount,created_at,email').order('created_at', { ascending: false }).limit(100),
    context.supabase.from('products').select('id,title,price,category').order('created_at', { ascending: false }).limit(100),
  ]);
  if (ordersError || productsError) throw new Error('Não foi possível abrir os dados da loja.');
  return { authorized: true, orders: orders ?? [], products: products ?? [], revenue: (orders ?? []).filter(order => order.status === 'pago').reduce((sum, order) => sum + order.amount, 0) };
});
export const saveProduct = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(input => z.object({ id: z.string().min(1).max(120), title: z.string().min(3).max(500), price: z.number().positive().max(1000000), category: z.string().min(1).max(100) }).parse(input)).handler(async ({ data, context }) => {
  const { data: isAdmin, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (roleError || isAdmin !== true) throw new Error('Acesso restrito ao administrador.');
  const { error } = await context.supabase.from('products').upsert(data);
  if (error) throw new Error('Não foi possível salvar o produto.');
  return { ok: true };
});
