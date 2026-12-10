import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from '@tanstack/react-router';
import { useEffect, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { CartProvider } from '@/lib/cart';
import appCss from '../styles.css?url';
import { reportLovableError } from '../lib/lovable-error-reporting';
function NotFoundComponent() { return <main className="mx-auto max-w-md px-6 py-20 text-center"><h1 className="text-xl font-bold">Página não encontrada</h1><Button asChild className="mt-6"><Link to="/">Voltar à loja</Link></Button></main>; }
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: 'tanstack_root_error_component' }); }, [error]);
  const retry = async () => { await router.invalidate(); reset(); };
  return <main className="mx-auto max-w-md px-6 py-20 text-center"><h1 className="text-xl font-bold">Não foi possível abrir esta página</h1><p className="mt-2 text-sm text-muted-foreground">Tente novamente em instantes.</p><Button onClick={retry} className="mt-6">Tentar novamente</Button></main>;
}
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({ meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { title: 'Lar Achadinhos' }, { name: 'description', content: 'Produtos para sua casa e seu dia a dia.' }, { property: 'og:title', content: 'Lar Achadinhos' }, { property: 'og:description', content: 'Produtos para sua casa e seu dia a dia.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'stylesheet', href: appCss }, { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700&family=Urbanist:wght@600;700;800&display=swap' }, { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }] }),
  shellComponent: RootShell, component: RootComponent, notFoundComponent: NotFoundComponent, errorComponent: ErrorComponent,
});
function RootShell({ children }: { children: ReactNode }) { return <html lang="pt-BR"><head><HeadContent /></head><body>{children}<Scripts /></body></html>; }
function RootComponent() { const { queryClient } = Route.useRouteContext(); return <QueryClientProvider client={queryClient}><CartProvider><Outlet /></CartProvider></QueryClientProvider>; }
