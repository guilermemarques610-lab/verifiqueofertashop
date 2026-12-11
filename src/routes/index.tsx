import { createFileRoute, redirect } from "@tanstack/react-router";

/** The site root opens the public storefront, preserving campaign parameters. */
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Achadinhos da Thay" },
      { name: "description", content: "Artigos e utilidades para o seu lar." },
      { property: "og:title", content: "Achadinhos da Thay" },
      { property: "og:description", content: "Artigos e utilidades para o seu lar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/loja${location.searchStr}${location.hash ? `#${location.hash.replace(/^#/, "")}` : ""}`,
      reloadDocument: true,
    });
  },
  component: () => null,
});
