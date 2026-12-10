import { createFileRoute, Link } from '@tanstack/react-router';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StoreShell } from '@/components/store/StoreShell';
import { ProductPhoto } from '@/components/store/ProductPhoto';
import { currency, findProduct } from '@/lib/catalog';
import { useCart } from '@/lib/cart';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/carrinho')({ head: () => pageHead('Sua sacola', 'Confira os produtos e quantidades da sua sacola na Lar Achadinhos.'), component: CartPage });
function CartPage() {
  const { items, update, remove } = useCart();
  const total = items.reduce((sum, item) => sum + (findProduct(item.id)?.price ?? 0) * item.quantity, 0);
  return <StoreShell title="Sua sacola">{items.length === 0 ? <div className="px-6 py-16 text-center"><ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" /><p className="mt-5 font-semibold">Sua sacola está vazia</p><Button asChild className="mt-6"><Link to="/loja">Continuar comprando</Link></Button></div> : <div className="px-4"><div className="divide-y divide-border">{items.map(item => { const product = findProduct(item.id); if (!product) return null; return <article key={item.id} className="flex gap-3 py-5"><ProductPhoto title={product.title} compact /><div className="min-w-0 flex-1"><h2 className="line-clamp-2 text-sm font-semibold">{product.title}</h2><p className="mt-1 text-xs text-muted-foreground">{item.option}</p><p className="mt-2 font-bold text-brand">{currency(product.price * item.quantity)}</p><div className="mt-2 flex items-center gap-2"><Button variant="outline" size="icon" className="h-7 w-7" aria-label={`Diminuir quantidade de ${product.shortName}`} disabled={item.quantity === 1} onClick={() => update(item.id, item.quantity - 1)}><Minus /></Button><span aria-label="Quantidade" className="w-6 text-center text-sm">{item.quantity}</span><Button variant="outline" size="icon" className="h-7 w-7" aria-label={`Aumentar quantidade de ${product.shortName}`} disabled={item.quantity === 99} onClick={() => update(item.id, item.quantity + 1)}><Plus /></Button><Button variant="ghost" size="icon" className="ml-auto h-7 w-7" aria-label={`Remover ${product.shortName}`} onClick={() => remove(item.id)}><Trash2 /></Button></div></div></article>; })}</div><div className="flex justify-between border-t border-border py-5 font-bold"><span>Subtotal</span><span>{currency(total)}</span></div><Button asChild className="w-full"><Link to="/checkout">Continuar para o pagamento</Link></Button><Button asChild variant="link" className="mt-3 w-full"><Link to="/loja">Continuar comprando</Link></Button></div>}</StoreShell>;
}
