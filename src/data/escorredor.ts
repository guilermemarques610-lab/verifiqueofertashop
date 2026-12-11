import { OFFICIAL_STORE_NAME } from "@/data/store-name";
import type { Product } from "./products";
import foto1 from "@/assets/products/escorredor/escorredor-carrossel-01.jpeg.asset.json";
import foto2 from "@/assets/products/escorredor/escorredor-carrossel-02.jpeg.asset.json";
import foto3 from "@/assets/products/escorredor/escorredor-carrossel-03.jpeg.asset.json";
import foto4 from "@/assets/products/escorredor/escorredor-carrossel-04.jpeg.asset.json";
import foto5 from "@/assets/products/escorredor/escorredor-carrossel-05.jpeg.asset.json";
import foto6 from "@/assets/products/escorredor/escorredor-carrossel-06.jpeg.asset.json";
import foto7 from "@/assets/products/escorredor/escorredor-carrossel-07.jpeg.asset.json";
import foto8 from "@/assets/products/escorredor/escorredor-carrossel-08.jpeg.asset.json";
import foto9 from "@/assets/products/escorredor/escorredor-carrossel-09.jpeg.asset.json";
import foto10 from "@/assets/products/escorredor/escorredor-carrossel-10.jpeg.asset.json";
import foto11 from "@/assets/products/escorredor/escorredor-carrossel-11.jpeg.asset.json";
import foto12 from "@/assets/products/escorredor/escorredor-carrossel-12.jpeg.asset.json";
import daniela from "@/assets/products/escorredor/daniela-ferreira.jpeg.asset.json";
import beatriz from "@/assets/products/escorredor/beatriz-silva.jpeg.asset.json";
import ana from "@/assets/products/escorredor/ana-clara.jpeg.asset.json";
import havyla from "@/assets/products/escorredor/havyla-santos.jpeg.asset.json";

export const ESCORREDOR_PRODUCT_ID = "ref-escorredor-2-andares";

/** Preço de venda e preço "de" (riscado) definidos pelo lojista; o desconto sai dos dois. */
export const escorredorPrice = 49.9;
export const escorredorOriginalPrice = 129.9;

const gallery = [foto1.url, foto2.url, foto3.url, foto4.url, foto5.url, foto6.url, foto7.url, foto8.url];

/** Título e textos escritos a partir das fotos do anúncio; o link do TikTok não pôde ser lido. */
export const escorredorProduct: Product = {
  id: ESCORREDOR_PRODUCT_ID,
  title: "Escorredor de Louças 2 Andares Preto com Bandeja e Bico de Drenagem Giratório",
  shortName: "Escorredor de louças 2 andares",
  images: gallery,
  price: escorredorPrice,
  originalPrice: escorredorOriginalPrice,
  discountPercent: Math.round((1 - escorredorPrice / escorredorOriginalPrice) * 100),
  couponText: "Cupom de frete grátis · Sem gasto mínimo",
  bonusText: "",
  rating: 5,
  ratingCount: 4,
  soldCount: 0,
  deliveryDate: "em até 15 dias úteis",
  shippingFee: 0,
  freeShipping: true,
  variations: [{ name: "Preto", image: foto1.url, images: gallery }],
  offers: [{ title: "Cupom de frete grátis", description: "Sem gasto mínimo", tone: "mint" }],
  creatorVideos: [],
  reviewsTotal: 4,
  reviewsAverage: 5,
  reviewsWithMedia: "4",
  reviewsBreakdown: [],
  reviewsOrigin: "Avaliações publicadas no anúncio do TikTok Shop",
  // Textos copiados dos prints; nomes e fotos fornecidos e autorizados pelo lojista.
  reviews: [
    { name: "Daniela Ferreira", date: "", stars: 5, text: "Capacidade: Tamanho ideal. Material: Bom, gostei razoável. Durabilidade: Acredito que vai durar, conforme cuidado.", avatar: daniela.url, avatarColor: "var(--muted-foreground)", photos: [foto9.url], attributes: ["Padrão"] },
    { name: "Beatriz Silva", date: "", stars: 5, text: "Capacidade: Ótima capacidade de louça. Recomendo, fica super organizado. Cabe bastante coisa.", avatar: beatriz.url, avatarColor: "var(--muted-foreground)", photos: [foto10.url], attributes: ["Padrão"] },
    { name: "Ana Clara", date: "", stars: 5, text: "Capacidade: Boa cabe bastante coisas e continua estável. Material: Parece ser bom e de boa durabilidade. Gostei muito de ter pezinho e de ser de 2 andares me possibilita colocar mais coisas escorrendo e combinou com a estética da minha pia.", avatar: ana.url, avatarColor: "var(--muted-foreground)", photos: [foto11.url], attributes: ["Padrão"] },
    { name: "Havyla Santos", date: "", stars: 5, text: "Perfeito, muito espaçoso e facil de montar! Qualidade otima agora é usar e aguardar para ver resistência e durabilidade, mas aparentemente o material é bem resistente.", avatar: havyla.url, avatarColor: "var(--muted-foreground)", photos: [foto12.url] },
  ],
  store: { name: OFFICIAL_STORE_NAME, storeReviews: "", soldCount: "", responseRate: "", onTimeRate: "", avatarColor: "oklch(0.588 0.233 12.18)" },
  moreFromStore: [],
  description: [
    "## Mais espaço na pia, louça seca e organizada",
    "Escorredor de dois andares na cor preta: pratos em cima, tigelas e copos embaixo, tudo em um só lugar ao lado da cuba.",
    "## Água direto para a pia",
    "A bandeja coletora tem um bico de drenagem que gira 270°, para a água escorrer para a cuba em qualquer posição da bancada.",
    "## Lugar para tudo",
    "• Andar superior para pratos",
    "• Andar inferior para tigelas, copos e panelas",
    "• Suporte para copos",
    "• Dois porta-talheres",
    "• Suporte lateral para tampa ou tábua de corte",
    "## Feito para a rotina da cozinha",
    "Estrutura resistente à água, antioxidante e antirriscos.",
    "Os objetos que ambientam as imagens não acompanham o produto.",
  ],
  specs: [
    { label: "Tipo", value: "Escorredor de louças de bancada" },
    { label: "Andares", value: "2" },
    { label: "Cor", value: "Preto" },
    { label: "Altura", value: "26 cm" },
    { label: "Largura", value: "28,5 cm" },
    { label: "Drenagem", value: "Bandeja com bico giratório de 270°" },
    { label: "Acessórios", value: "2 porta-talheres, suporte para copos e suporte para tampa ou tábua" },
  ],
  differentials: [
    "Dois andares para aproveitar o espaço da pia",
    "Bico de drenagem giratório de 270°",
    "Porta-talheres e suporte para copos",
    "Suporte para tampa ou tábua de corte",
    "Resistente à água, antioxidante e antirriscos",
  ],
  warranty: [],
  category: "Casa e cozinha",
  recommendations: [],
};
