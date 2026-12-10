import { useMemo, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Grid2X2, List, Search, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { catalog, currency } from '@/lib/catalog';
import { StoreShell } from './StoreShell';
import { ProductPhoto } from './ProductPhoto';
export function Storefront() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('recommended');
  const [grid, setGrid] = useState(false);
  const products = useMemo(() => {
    const filtered = catalog.filter(item => item.title.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR')) && (!category || item.category === category));
    return sort === 'price' ? filtered.toSorted((a, b) => a.price - b.price) : filtered;
  }, [query, category, sort]);
  const categories = [...new Set(catalog.map(item => item.category))];
  return <StoreShell>
    <section className="store-header-background px-4 pb-5 text-brand-foreground"><div className="flex items-center gap-3 pt-4"><div className="grid h-14 w-14 place-items-center rounded-full bg-background text-brand"><Store className="h-7 w-7" /></div><div><h1 className="text-2xl font-bold">Lar Achadinhos</h1><p className="mt-1 text-xs opacity-80">Achados para sua casa e seu dia a dia</p></div></div></section>
    <div className="px-4 py-4"><label className="flex items-center gap-2 rounded-md border border-input px-3"><Search className="h-4 w-4 text-muted-foreground" /><input aria-label="Pesquisar produtos" placeholder="Buscar produtos" value={query} onChange={event => setQuery(event.target.value)} className="h-10 min-w-0 flex-1 bg-background text-sm outline-none" /></label></div>
    <nav aria-label="Categorias" className="no-scrollbar flex gap-2 overflow-x-auto border-b border-border px-4 pb-3"><Button variant={category === '' ? 'default' : 'outline'} size="sm" onClick={() => setCategory('')}>Todos</Button>{categories.map(name => <Button key={name} size="sm" variant={category === name ? 'default' : 'outline'} onClick={() => setCategory(name)}>{name}</Button>)}</nav>
    <section className="px-4 pt-5"><div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Produtos <span className="text-xs font-normal text-muted-foreground">({products.length})</span></h2><div className="flex items-center gap-2"><select aria-label="Ordenar produtos" value={sort} onChange={event => setSort(event.target.value)} className="max-w-32 bg-background text-xs"><option value="recommended">Recomendados</option><option value="price">Menor preço</option></select><Button variant="ghost" size="icon" aria-label={grid ? 'Visualizar em lista' : 'Visualizar em grade'} onClick={() => setGrid(value => !value)}>{grid ? <List /> : <Grid2X2 />}</Button></div></div>
      {products.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">Nenhum produto encontrado.</p>}
      <div className={grid ? 'grid grid-cols-2 gap-3' : 'divide-y divide-border'}>{products.map(item => <article key={item.id} className={grid ? 'overflow-hidden rounded-md border border-border' : 'flex gap-3 py-4'}><Link to="/produto" search={{ id: item.id }} className={grid ? 'block' : 'shrink-0'}><ProductPhoto title={item.title} compact={!grid} /></Link><div className={grid ? 'p-3' : 'min-w-0 flex-1'}><Link to="/produto" search={{ id: item.id }} className="line-clamp-2 text-sm font-semibold leading-snug">{item.title}</Link><p className="mt-2 inline-block rounded-sm bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand-soft-foreground">{item.discountPercent}% OFF</p><p className="mt-2 text-lg font-bold text-brand">{currency(item.price)}</p><p className="text-[11px] text-muted-foreground line-through">{currency(item.originalPrice)}</p><Button asChild size="sm" className="mt-3"><Link to="/produto" search={{ id: item.id }}>Ver produto</Link></Button></div></article>)}</div>
    </section>
  </StoreShell>;
}
