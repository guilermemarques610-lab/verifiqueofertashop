import { createFileRoute, Link, redirect } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getAdminData, saveProduct } from '@/lib/admin.functions';
import { currency, catalog } from '@/lib/catalog';
import { pageHead } from '@/lib/metadata';
import { Button } from '@/components/ui/button';
import { StoreShell } from '@/components/store/StoreShell';
export const Route = createFileRoute('/admin')({ ssr: false, beforeLoad: async () => { const { data, error } = await supabase.auth.getUser(); if (error || !data.user) throw redirect({ to: '/auth' }); }, head: () => pageHead('Painel administrativo', 'Gerencie produtos e acompanhe os pedidos da Lar Achadinhos.'), component: AdminPage });
function AdminPage() {
  const load = useServerFn(getAdminData);
  const save = useServerFn(saveProduct);
  const report = useQuery({ queryKey: ['admin-data'], queryFn: () => load() });
  const [tab, setTab] = useState('orders');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const signOut = async () => { const { error } = await supabase.auth.signOut(); if (error) { setMessage('Não foi possível sair.'); return; } window.location.assign('/auth'); };
  const submit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true);
    const form = new FormData(event.currentTarget);
    const field = (name: string) => { const value = form.get(name); return typeof value === 'string' ? value : ''; };
    try { await save({ data: { id: field('id'), title: field('title'), price: Number(field('price')), category: field('category') } }); await report.refetch(); setMessage('Produto salvo.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Não foi possível salvar.'); }
    finally { setBusy(false); }
  };
  if (report.isPending) return <StoreShell title="Painel da loja"><p role="status" className="p-6 text-sm">Carregando…</p></StoreShell>;
  if (report.isError) return <StoreShell title="Painel da loja"><p className="p-6 text-sm">Não foi possível carregar o painel.</p><Button onClick={() => report.refetch()} className="mx-6">Tentar novamente</Button></StoreShell>;
  if (!report.data.authorized) return <StoreShell title="Acesso restrito"><p className="p-6 text-sm">Esta conta não tem permissão para administrar a loja.</p><Button className="mx-6" onClick={signOut}>Sair</Button></StoreShell>;
  return <StoreShell title="Painel da loja"><div className="px-4 py-5"><div className="grid grid-cols-2 gap-4 border-b border-border pb-5"><div><p className="text-xs text-muted-foreground">Pedidos importados</p><p className="mt-1 text-2xl font-bold">{report.data.orders.length}</p></div><div><p className="text-xs text-muted-foreground">Vendas pagas</p><p className="mt-1 text-2xl font-bold">{currency(report.data.revenue)}</p></div></div><nav className="my-5 flex gap-2"><Button size="sm" variant={tab === 'orders' ? 'default' : 'outline'} onClick={() => setTab('orders')}>Pedidos</Button><Button size="sm" variant={tab === 'products' ? 'default' : 'outline'} onClick={() => setTab('products')}>Produtos</Button><Button variant="ghost" size="sm" className="ml-auto" onClick={signOut}>Sair</Button></nav>{tab === 'orders' ? <div>{report.data.orders.length === 0 && <p className="py-8 text-sm leading-relaxed text-muted-foreground">Nenhum pedido foi importado. Os dados anteriores precisam ser enviados para aparecerem aqui.</p>}{report.data.orders.map(order => <article key={order.id} className="border-b border-border py-4 text-sm"><div className="flex justify-between"><strong>{order.id.slice(0, 8)}</strong><span>{currency(order.amount)}</span></div><p className="mt-1 text-muted-foreground">{order.email ?? 'Sem e-mail'} · {order.status}</p></article>)}</div> : <><h2 className="font-bold">Catálogo original</h2>{catalog.map(product => <div key={product.id} className="flex justify-between gap-3 border-b border-border py-3 text-sm"><span>{product.shortName}</span><strong className="shrink-0">{currency(product.price)}</strong></div>)}<h2 className="mt-7 font-bold">Produtos adicionados</h2>{report.data.products.map(product => <div key={product.id} className="flex justify-between gap-3 border-b border-border py-3 text-sm"><span>{product.title}</span><strong>{currency(product.price)}</strong></div>)}<form onSubmit={submit} className="mt-6 space-y-3"><h3 className="font-semibold">Adicionar ou atualizar produto</h3><label className="block text-sm">Código<input name="id" required className="mt-1 h-10 w-full rounded-md border border-input px-3" /></label><label className="block text-sm">Nome<input name="title" required minLength={3} className="mt-1 h-10 w-full rounded-md border border-input px-3" /></label><label className="block text-sm">Preço<input name="price" type="number" min="0.01" step="0.01" required className="mt-1 h-10 w-full rounded-md border border-input px-3" /></label><label className="block text-sm">Categoria<input name="category" required className="mt-1 h-10 w-full rounded-md border border-input px-3" /></label><Button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Salvar produto'}</Button></form></>}{message && <p role="status" className="mt-4 text-sm">{message}</p>}<Button asChild variant="link" className="mt-4"><Link to="/loja">Abrir loja</Link></Button></div></StoreShell>;
}
