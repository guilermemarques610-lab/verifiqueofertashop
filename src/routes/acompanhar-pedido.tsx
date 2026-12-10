import { createFileRoute } from '@tanstack/react-router';
import { StoreShell } from '@/components/store/StoreShell';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/acompanhar-pedido')({ head: () => pageHead('Acompanhar pedido', 'Informações de acompanhamento dos pedidos da Lar Achadinhos.'), component: TrackingPage });
function TrackingPage() { return <StoreShell title="Acompanhar pedido"><div className="px-4 py-8"><p className="text-sm leading-relaxed text-muted-foreground">Os pedidos anteriores ainda não foram importados para esta loja. O acompanhamento ficará disponível após a transferência dos dados.</p></div></StoreShell>; }
