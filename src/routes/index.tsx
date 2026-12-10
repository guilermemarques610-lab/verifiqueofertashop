import { createFileRoute } from '@tanstack/react-router';
import { Storefront } from '@/components/store/Storefront';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/')({ head: () => pageHead('Loja oficial', 'Produtos e utilidades para sua casa. Confira o catálogo da Lar Achadinhos.'), component: Storefront });
