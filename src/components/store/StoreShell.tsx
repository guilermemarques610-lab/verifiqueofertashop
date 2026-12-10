import { Link } from '@tanstack/react-router';
import { ArrowLeft, ShoppingBag, Store, UserRound } from 'lucide-react';
import type { ReactNode } from 'react';
import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
export function StoreShell({ children, title }: { children: ReactNode; title?: string }) {
  const { items } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return <div className="min-h-screen bg-muted/60"><div className="mx-auto min-h-screen w-full max-w-md bg-background pb-12">
    <header className="store-header-background flex items-center justify-between px-4 py-4 text-brand-foreground">
      <Button asChild variant="ghost" size="icon"><Link to="/loja" aria-label="Voltar à loja"><ArrowLeft /></Link></Button>
      <Link to="/loja" className="flex items-center gap-2 text-sm font-bold"><Store className="h-4 w-4" />Lar Achadinhos</Link>
      <div className="flex gap-1"><Button asChild variant="ghost" size="icon"><Link to="/auth" aria-label="Acessar painel"><UserRound /></Link></Button><Button asChild variant="ghost" size="icon"><Link to="/carrinho" aria-label={`Sacola, ${count} produtos`} className="relative"><ShoppingBag /><span className="absolute right-0 top-0 rounded-full bg-brand px-1 text-[10px]">{count}</span></Link></Button></div>
    </header>
    {title && <h1 className="border-b border-border px-4 py-5 text-xl font-bold">{title}</h1>}
    {children}
    <footer className="mt-8 border-t border-border px-4 pt-5 text-center text-xs text-muted-foreground"><p>Lar Achadinhos</p><Link to="/acompanhar-pedido" className="mt-3 inline-block underline">Acompanhar pedido</Link></footer>
  </div></div>;
}
