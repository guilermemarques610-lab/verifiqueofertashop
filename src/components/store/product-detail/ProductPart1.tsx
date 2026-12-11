import { OFFICIAL_STORE_NAME } from "@/data/store-name";
import { Link } from "@tanstack/react-router";
import { Bookmark } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { MoreHorizontal } from "lucide-react";
import { Play } from "lucide-react";
import { Search } from "lucide-react";
import { Share2 } from "lucide-react";
import { Shield } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { Star } from "lucide-react";
import { Ticket } from "lucide-react";
import { currency } from "@/data/products";
import truckTeal from "@/assets/truck-teal.png";
import { OfficialTags } from "../OfficialTags";
import { catalogSearch } from "@/lib/product-navigation";
import referencePriceBand from "@/assets/price-band.jpg";
import { Button } from "@/components/ui/button";
import mainVideo from "@/assets/cooktop/video-principal.mp4.asset.json";
import mainVideoCover from "@/assets/cooktop/video-principal-capa.jpg.asset.json";
import { christmasTreeReviewReference } from "@/lib/christmas-tree-review-reference";
import { TicketIcon } from "./product-shared";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPart1({ model }: { model: Model }) {
  const { handleGallery0, handleGallery1, handleGallery2, handleGallery3, handleGallery4, backDestination, product, setShareOpen, count, galleryRef, setSlide, hasMainVideo, setInfoOpen, galleryImages, selectedColor, openPhoto, currentGalleryPhoto, slide, moveGallery, setProtectionOpen, unitDiscount, unitPrice, unitOriginal, saved, setSaved, setSheetMode, setSheetOpen, selectedName, extraLabel } = model;
  return (<>
        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-background px-3 py-2">
          <Button asChild variant="ghost" size="icon"><Link aria-label="Voltar" to={backDestination.to} search={backDestination.search} replace>
            <ChevronRight className="h-5 w-5 rotate-180" />
          </Link></Button>
          <Button asChild variant="ghost" className="flex h-9 min-w-0 flex-1 justify-start gap-2 rounded-full bg-muted px-3 text-left"><Link to="/loja" search={catalogSearch} aria-label="Pesquisar produtos">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate text-xs text-muted-foreground">{product.title}</span>
          </Link></Button>
          <button aria-label="Compartilhar" className="p-1" onClick={() => setShareOpen(true)}>
            <Share2 className="h-5 w-5" />
          </button>
          <Link to="/carrinho" aria-label="Carrinho" className="relative p-1">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
                {count}
              </span>
            )}
          </Link>
          <button aria-label="Mais opções" className="p-1" onClick={() => setShareOpen(true)}>
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </header>

        {/* Gallery */}
        <div className="relative bg-background">
          <div
            ref={galleryRef}
            className="no-scrollbar flex h-[min(100vw,448px,52svh)] snap-x snap-mandatory overflow-x-auto overflow-y-hidden"
            onScroll={(e) => {
              const el = e.currentTarget;
              setSlide(Math.round(el.scrollLeft / el.clientWidth));
            }}
            onPointerDownCapture={handleGallery0}
            onPointerMoveCapture={handleGallery1}
            onPointerUpCapture={handleGallery2}
            onPointerCancelCapture={handleGallery3}
            onClickCapture={handleGallery4}
          >
            {hasMainVideo && <button
              className="relative h-full w-full shrink-0 snap-center"
              onClick={(e) => {
                const v = e.currentTarget.querySelector("video");
                if (!v) return;
                if (v.paused) { v.muted = false; void v.play().catch(() => { setInfoOpen("Vídeo indisponível"); }); }
                else v.pause();
              }}
              aria-label="Reproduzir ou pausar vídeo do produto"
            >
              <video
                src={mainVideo.url}
                poster={mainVideoCover.url}
                muted
                loop
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-foreground/60 px-2 py-0.5 text-[10px] font-medium text-background">
                <Play className="h-3 w-3 fill-current" /> Toque para reproduzir
              </span>
            </button>}
            {galleryImages.map((src, i) => (
              <div key={src} className="h-full w-full shrink-0 snap-center">
                <img
                  src={src}
                  alt={`${product.title} — ${selectedColor?.name ?? ""}`}
                  data-editor-field="product-image" data-editor-product={product.id} data-editor-label="foto do produto"
                  className="h-full w-full object-contain"
                  width={1024}
                  height={1024}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  {...(i === 0 ? { fetchPriority: "high" as const } : {})}
                />
              </div>
            ))}
          </div>
          <Button variant="ghost" size="icon" aria-label="Ampliar foto" onClick={() => openPhoto(currentGalleryPhoto(), galleryImages)} className="absolute right-2 top-2 rounded-full bg-background/80"><Search className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" aria-label="Foto anterior" disabled={slide === 0} onClick={() => moveGallery(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80"><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" aria-label="Próxima foto" disabled={slide === galleryImages.length + (hasMainVideo ? 1 : 0) - 1} onClick={() => moveGallery(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80"><ChevronRight /></Button>
          <span className="absolute bottom-3 right-3 rounded-full bg-foreground/60 px-2 py-0.5 text-[11px] text-background">
            {slide + 1}/{galleryImages.length + (hasMainVideo ? 1 : 0)}
          </span>
        </div>

        {/* Price banner */}
        <div className="reference-price-band relative aspect-[1774/308] w-full overflow-hidden">
          <img
            src={referencePriceBand}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />
          <Button variant="ghost" aria-label="Oficial · 100% autêntico · Devoluções gratuitas" onClick={() => setProtectionOpen(true)} className="absolute inset-0 h-full w-full rounded-none hover:bg-transparent" />
          <div className="pointer-events-none absolute inset-0">
            {unitDiscount > 0 && <span className="absolute left-[2.8%] top-[23%] flex h-[33%] w-[12.8%] items-center justify-center text-[12px] font-extrabold leading-none text-deal-badge-foreground">-{unitDiscount}%</span>}
            <span data-editor-field="product-price" data-editor-product={product.id} data-editor-label="preço" className="absolute left-[22%] top-[23%] flex h-[33%] items-center gap-1 whitespace-nowrap text-[18px] font-bold leading-none text-deal-foreground">{currency(unitPrice)}<Ticket className="h-5 w-5" /></span>
            {unitOriginal > unitPrice && <span className="absolute left-[3.6%] top-[69%] text-[11px] leading-none text-deal-muted line-through">{currency(unitOriginal)}</span>}
          </div>
        </div>

        {/* Coupons strip */}
        <div className="@container no-scrollbar flex items-center gap-2 overflow-x-auto px-3 py-1.5">
          <span className="flex shrink-0 items-center gap-1.5 rounded-[3px] bg-coupon-bg px-2 py-0.5">
            <TicketIcon className="h-[2.8cqw] w-[2.8cqw] shrink-0" />
            <span className="whitespace-nowrap text-[3cqw] font-medium text-coupon-fg">
              {product.couponText}
            </span>
          </span>
          {product.bonusText && (
            <span className="flex shrink-0 items-center gap-1 rounded-[3px] bg-coupon-bg px-2 py-0.5">
              <span className="whitespace-nowrap text-[3cqw] font-medium text-coupon-fg">
                {product.bonusText} ›
              </span>
            </span>
          )}
        </div>


        {/* Title */}
        <section className="px-4 pb-2">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-[15px] font-bold leading-snug" data-editor-field="product-title" data-editor-product={product.id} data-editor-label="título do produto">
              <OfficialTags />
              {product.title}
            </h1>
            <button aria-label={saved ? "Remover dos salvos" : "Salvar"} aria-pressed={saved} onClick={() => setSaved((value) => !value)} className="shrink-0 p-1">
              <Bookmark className={`h-5 w-5 ${saved ? "fill-brand text-brand" : ""}`} />
            </button>
          </div>
          {product.ratingCount > 0 && <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-star text-star" />
            <span className="text-foreground">{product.id === "ref-20457" ? "4,9/5" : product.rating.toFixed(1)}</span>
            <span className="text-brand">({product.id === "ref-20457" ? `${christmasTreeReviewReference.count.toLocaleString("pt-BR")} avaliações` : `${product.ratingCount}${product.reviewsOrigin && Number(product.reviewsWithMedia) > 0 ? " com fotos" : ""}`})</span>
            {product.reviewsOrigin && product.id !== "ref-20457" && <span>· {product.reviewsTotal} avaliações no total</span>}
            <span>{product.soldCount} vendidos</span>
            <span>{product.reviewsOrigin ? "Dados da loja de referência" : `Avaliações do produto. ${OFFICIAL_STORE_NAME}`}</span>
          </p>}

        </section>

        <div className="h-px bg-border" />

        {/* Shipping */}
        <section className="px-4 py-3">
          <div className="flex items-center gap-2 text-xs">
            <img src={truckTeal} alt="" className="h-4 w-5 shrink-0 object-contain" />
            <span className="rounded bg-mint px-1.5 py-0.5 text-[11px] font-bold text-mint-foreground">
              Frete grátis
            </span>
            <span>Receba até {product.deliveryDate}</span>
          </div>
          <p className="ml-6 mt-1 text-[11px] text-muted-foreground line-through">
            Taxa de envio: {currency(product.shippingFee)}
          </p>
        </section>

        <div className="mx-4 h-px bg-border" />

        <button
          className="flex w-full items-center gap-2 px-4 py-3 text-left text-xs"
          onClick={() => setProtectionOpen(true)}
        >
          <Shield className="h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1">Devoluções gratuitas em 30 dias • Cancelamento fácil</span>
        </button>

        {/* Variações (cor) */}
        <button
          data-testid="open-colors"
          className="flex w-full items-center gap-3 px-4 pb-2 pt-1 text-left"
          onClick={() => {
            setSheetMode("cart");
            setSheetOpen(true);
          }}
        >
          <span className="grid h-4 w-4 shrink-0 grid-cols-2 gap-0.5 opacity-60">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="rounded-[1px] bg-foreground" />
            ))}
          </span>
          <img
            src={selectedColor?.image}
            alt={selectedName}
            className="h-10 w-10 shrink-0 rounded-lg bg-muted object-cover"
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{selectedName}{extraLabel ? `, ${extraLabel}` : ""}</span>
            <span className="block text-xs text-muted-foreground">
              {product.variations.length === 1 ? "Modelo disponível" : `${product.variations.length} opções disponíveis`}
            </span>
          </span>
          <ChevronRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground" />
        </button></>);
}
