import { createFileRoute } from '@tanstack/react-router';
import { Storefront } from '@/components/store/Storefront';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/loja')({ head: () => pageHead('Catálogo de produtos', 'Explore os produtos da Lar Achadinhos por categoria e preço.'), component: Storefront });
