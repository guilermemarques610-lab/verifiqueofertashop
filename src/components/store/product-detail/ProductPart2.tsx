import { Camera } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Play } from "lucide-react";
import { Shield } from "lucide-react";
import { ThumbsUp } from "lucide-react";
import { Video } from "lucide-react";
import { UserRound } from "lucide-react";
import { christmasTreeReviewReference } from "@/lib/christmas-tree-review-reference";
import { Stars } from "./product-shared";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPart2({ model }: { model: Model }) {
  const { handleGallery5, handleGallery6, handleGallery7, product, openPhoto, setProtectionOpen, setClaimedOffers, claimedOffers, TABS, scrollTo, activeTab, setVideoOpen, visibleReviews, setReviewVideoOpen, setReviewsExpanded, reviewsExpanded } = model;
  return (<>

        <div className="mx-4 h-px bg-border" />

        {/* Proteção do cliente */}
        <section className="px-4 py-3">
          <button
            className="flex w-full items-center gap-1.5 text-left"
            onClick={() => setProtectionOpen(true)}
          >
            <Shield className="h-4 w-4 shrink-0 text-star" />
            <span className="text-sm font-bold text-star">Proteção do cliente</span>
            <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </button>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] text-muted-foreground">
            {[
              "Devolução gratuita",
              "Reembolso se algo der errado",
              "Pagamento 100% seguro",
              "Se o seu pedido não for enviado no prazo",
            ].map((t) => (
              <li key={t} className="flex gap-1">
                <span className="text-star">✓</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="h-px bg-border" />

        {/* Ofertas */}
        {product.offers.length > 0 && (
        <section
          className="px-4 py-3"
          ref={handleGallery5}
        >
          <button onClick={() => setProtectionOpen(true)} className="flex w-full items-center text-left">
            <h2 className="text-sm font-bold">Ofertas</h2>
            <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </button>
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            {product.offers.map((offer) => (
              <div
                key={offer.title}
                className={`flex w-[74%] shrink-0 items-center justify-between gap-2 rounded-lg p-3 ${
                  offer.tone === "mint" ? "bg-mint/60" : "bg-brand-soft"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-bold">{offer.title}</p>
                  <p className="text-[11px] leading-snug text-muted-foreground">
                    {offer.description}
                  </p>
                </div>
                <button onClick={() => setClaimedOffers((current) => [...current, offer.title])} disabled={claimedOffers.includes(offer.title)} className="shrink-0 rounded-full border border-brand px-3 py-1 text-[11px] font-bold text-brand">
                  {claimedOffers.includes(offer.title) ? "Aplicado" : "Usar"}
                </button>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Tabs */}
        <nav className="no-scrollbar sticky top-[53px] z-20 flex gap-5 overflow-x-auto border-b border-border bg-background px-4 pt-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => scrollTo(tab)}
              className={`shrink-0 whitespace-nowrap pb-2 text-[13px] ${
                activeTab === tab
                  ? "border-b-2 border-foreground font-bold text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {product.creatorVideos.length > 0 && (
          <>
            <section
              className="px-4 py-4"
              ref={handleGallery6}
            >
              <div className="flex items-start gap-2">
                <Video className="mt-0.5 h-4 w-4 shrink-0" />
                <h2 className="max-w-[45%] text-base font-bold leading-snug">Conteúdo de criadores</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{product.creatorVideos.every((v) => v.source === "manufacturer") ? "Vídeo do fabricante" : product.creatorVideos.every((v) => v.source === "product") ? "Detalhes do produto" : "Vídeos de quem testou"}</p>
              </div>
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                {product.creatorVideos.map((c, i) => (
                  <button
                    key={`${c.name}-${i}`}
                    aria-label={`Assistir vídeo de ${c.name}`}
                    data-testid={`video-${i}`}
                    className="relative h-52 w-[130px] shrink-0 overflow-hidden rounded-lg bg-foreground"
                    onClick={() => setVideoOpen(i + 1)}
                  >
                    <img src={c.thumb} alt={c.name} loading="lazy" className="h-full w-full object-cover opacity-90" />
                    <span className="absolute inset-0 grid place-items-center"><Play className="h-8 w-8 fill-background/80 text-background/80" /></span>
                    <span className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-foreground/80 to-transparent p-2 text-left">
                      <img src={c.avatar} alt={c.name} loading="lazy" className="h-5 w-5 shrink-0 rounded-full object-cover" />
                      <span className="min-w-0 truncate text-[10px] font-medium text-background">{c.name}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
            <div className="h-px bg-border" />
          </>
        )}

        {/* Opiniões */}
        {product.reviews.length > 0 && <section
          className="px-4 py-4"
          ref={handleGallery7}
        >
          <h2 className="text-base font-bold">Avaliações dos clientes ({product.id === "ref-20457" ? christmasTreeReviewReference.count.toLocaleString("pt-BR") : product.reviewsTotal})</h2>
          {product.reviewsOrigin && <p className="mt-1 text-xs text-muted-foreground">{product.id === "ref-20457" ? "Avaliações publicadas na loja de referência" : product.reviewsOrigin}</p>}
          {product.reviewsOrigin && Number(product.reviewsWithMedia) > 0 && <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Camera className="size-3.5" /> {product.reviewsWithMedia} avaliações com fotos nesta amostra</p>}
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xl font-bold">
              {product.id === "ref-20457" ? christmasTreeReviewReference.rating.toLocaleString("pt-BR") : product.reviewsAverage.toFixed(1)}
              <span className="text-xs font-normal text-muted-foreground">/5</span>
            </span>
            <Stars value={product.id === "ref-20457" ? christmasTreeReviewReference.rating : product.reviewsAverage} />
            {product.reviewsSourceStoreTotal && <span className="text-xs text-muted-foreground">{product.reviewsSourceStoreTotal >= 1000 ? `${Math.floor(product.reviewsSourceStoreTotal / 1000)} mil` : product.reviewsSourceStoreTotal} avaliações na loja</span>}
          </div>

          <ul className="mt-4 space-y-5">
            {visibleReviews.map((r, idx) => (
              <li key={`${r.name}-${idx}`} className="border-b border-border pb-5 last:border-0">
                <div className="flex items-center gap-2">
                  {r.avatar ? (
                    <img
                      src={r.avatar}
                      alt={r.name}
                      loading="lazy"
                      className="h-8 w-8 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-background"
                      style={{ backgroundColor: r.avatarColor }}
                    >
                      {product.id === "ref-20457" ? <UserRound className="size-4" aria-hidden /> : r.name[0]?.toUpperCase()}
                    </span>
                  )}
                  <p className="truncate text-[13px] font-semibold">{r.name}</p>
                </div>
                <Stars value={r.stars} className="mt-1.5" />
                {r.date && <p className="mt-0.5 text-[11px] text-review-date">{r.date}</p>}
                {r.attributes?.map((a) => {
                  const sep = a.indexOf(":");
                  return (
                    <p key={a} className="mt-1 text-[12px]">
                      <span className="text-muted-foreground">{a.slice(0, sep + 1)}</span>
                      {a.slice(sep + 1)}
                    </p>
                  );
                })}
                <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed">{r.text}</p>
                {(r.photos.length > 0 || r.video) && (
                  <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
                    {r.video && (
                      <button
                        onClick={() => { if (r.video) setReviewVideoOpen(r.video); }}
                        aria-label={`Vídeo da avaliação de ${r.name}`}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-muted"
                      >
                        <img
                          src={r.video}
                          {...(r.videoPoster ? { src: r.videoPoster } : {})}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 grid place-items-center">
                          <Play className="h-6 w-6 fill-background/80 text-background/80" />
                        </span>
                      </button>
                    )}
                    {r.photos.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => openPhoto(p, r.photos)}
                        aria-label={`Foto ${i + 1} da avaliação de ${r.name}`}
                        className="h-24 w-24 shrink-0 overflow-hidden rounded-md"
                      >
                        <img
                          src={p}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full bg-muted object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
                {r.sellerReply && (
                  <div className="mt-2 rounded-md bg-muted p-3">
                    <p className="text-[12px] font-bold">Resposta Do Vendedor:</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                      {r.sellerReply}
                    </p>
                  </div>
                )}
                {r.likes && (
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {r.likes}
                  </p>
                )}
              </li>
            ))}
          </ul>
          {product.reviews.length > 5 && (
            <button
              className="mt-4 w-full rounded-full border border-border py-2 text-[13px] font-semibold"
              onClick={() => setReviewsExpanded((value) => !value)}
            >
              {reviewsExpanded ? "Ver menos avaliações" : `Ver todas as ${product.reviews.length} avaliações${Number(product.reviewsWithMedia) > 0 ? " com imagens e vídeos" : ""}`}
            </button>
          )}
        </section>}</>);
}
