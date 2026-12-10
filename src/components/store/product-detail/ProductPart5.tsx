import { BadgeCheck } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Copy } from "lucide-react";
import { Share2 } from "lucide-react";
import { Shield } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { Truck } from "lucide-react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shareStoreLink } from "@/lib/store-share";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPart5({ model }: { model: Model }) {
  const { handleGallery10, handleGallery11, product, setShareOpen, setInfoOpen, setProtectionOpen, setSheetMode, setSheetOpen, setVideoOpen, setReviewVideoOpen, videoOpen, photoOpen, setPhotoOpen, movePhoto, photoImages, reviewVideoOpen, protectionOpen, shareOpen, setShareFeedback, shareFeedback } = model;
  return (<>

      {/* Creator video overlay */}
      {videoOpen !== null && (
        <div role="dialog" aria-modal="true" aria-label="Vídeo do produto" className="fixed inset-0 z-50 bg-foreground">
          <button
            aria-label="Fechar"
            className="absolute right-4 top-4 z-10 text-background"
            onClick={() => setVideoOpen(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="grid h-full place-items-center p-6 text-center">
            <div className="w-full max-w-xl">
              {product.creatorVideos[videoOpen - 1]?.embedUrl ? (
                <iframe
                  title={product.creatorVideos[videoOpen - 1]?.name ?? "Vídeo do criador"}
                  sandbox="allow-scripts allow-presentation allow-popups"
                  src={`${product.creatorVideos[videoOpen - 1]?.embedUrl}?autoplay=1&rel=0`}
                  className="aspect-video w-full max-w-xl border-0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : <video
                key={product.creatorVideos[videoOpen - 1]?.video}
                poster={product.creatorVideos[videoOpen - 1]?.thumb}
                autoPlay
                controls
                loop
                muted
                playsInline
                preload="metadata"

                className="mx-auto max-h-[65vh] rounded-xl bg-foreground object-contain"
              >
                {product.creatorVideos[videoOpen - 1]?.video && <source src={product.creatorVideos[videoOpen - 1]?.video} type="video/webm" />}
                <source src={product.creatorVideos[videoOpen - 1]?.videoMp4} type="video/mp4" />
              </video>}
              <p className="mt-3 text-sm font-semibold text-background">
                {product.creatorVideos[videoOpen - 1]?.name}
              </p>
              <p className="text-[11px] text-background/60">{product.creatorVideos[videoOpen - 1]?.source === "manufacturer" ? "Fabricante" : product.creatorVideos[videoOpen - 1]?.source === "product" ? "Vídeo do produto" : "Criador"}</p>
              <button
                className="mt-4 rounded-full bg-brand px-8 py-2.5 text-sm font-bold text-brand-foreground"
                onClick={() => {
                  setVideoOpen(null);
                  setSheetMode("buy");
                  setSheetOpen(true);
                }}
              >
                Comprar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen photo */}
      {photoOpen && (
        <div
          role="dialog" aria-modal="true" aria-label="Imagem ampliada"
          className="fixed inset-0 z-50 bg-foreground"
        >
          <button type="button" tabIndex={-1} aria-label="Fechar ao tocar fora" className="absolute inset-0 h-full w-full cursor-default" onClick={() => setPhotoOpen(null)} />
          <button
            aria-label="Fechar"
            className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-background/20 text-background backdrop-blur"
            onClick={(e) => {
              e.stopPropagation();
              setPhotoOpen(null);
            }}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="pointer-events-none relative grid h-full place-items-center p-4">
            <img
              src={photoOpen}
              alt="Imagem do produto em tela cheia"
              className="pointer-events-auto max-h-full w-full object-contain"
              onTouchStart={handleGallery10}
              onTouchEnd={handleGallery11}
            />
          </div>
          {photoImages.length > 1 && <>
            <Button variant="ghost" size="icon" aria-label="Imagem ampliada anterior" className="absolute left-2 top-1/2 bg-background/80" onClick={(event) => { event.stopPropagation(); movePhoto(-1); }}><ChevronLeft /></Button>
            <Button variant="ghost" size="icon" aria-label="Próxima imagem ampliada" className="absolute right-2 top-1/2 bg-background/80" onClick={(event) => { event.stopPropagation(); movePhoto(1); }}><ChevronRight /></Button>
          </>}
        </div>
      )}

      {/* Fullscreen review video */}
      {reviewVideoOpen && (
        <div
          role="dialog" aria-modal="true" aria-label="Vídeo da avaliação"
          className="fixed inset-0 z-50 bg-foreground"
        >
          <button type="button" tabIndex={-1} aria-label="Fechar ao tocar fora" className="absolute inset-0 h-full w-full cursor-default" onClick={() => setReviewVideoOpen(null)} />
          <button
            aria-label="Fechar"
            className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-background/20 text-background backdrop-blur"
            onClick={(e) => {
              e.stopPropagation();
              setReviewVideoOpen(null);
            }}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="pointer-events-none relative grid h-full place-items-center p-4">
            <video
              src={reviewVideoOpen}
              controls
              autoPlay
              playsInline
              className="pointer-events-auto max-h-full w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Protection modal */}
      {protectionOpen && (
        <div className="fixed inset-0 z-50">
          <button
            aria-label="Fechar"
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setProtectionOpen(false)}
          />
          <div role="dialog" aria-modal="true" aria-label="Proteção do cliente" className="absolute bottom-0 left-1/2 max-h-[85svh] w-full max-w-md -translate-x-1/2 overflow-y-auto rounded-t-2xl bg-background p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1 text-base font-bold">
                <ShoppingBag className="h-4 w-4" /> Loja Oficial
              </h2>
              <button aria-label="Fechar" onClick={() => setProtectionOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 flex gap-2 text-[11px] font-semibold">
              <span className="rounded bg-muted px-2 py-1">100% autêntico</span>
              <span className="rounded bg-muted px-2 py-1">Devolução gratuita em 30 dias</span>
              <span className="rounded bg-muted px-2 py-1">Frete grátis</span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Produtos com o selo Oficial vêm diretamente dos proprietários das marcas ou de
              revendedores autorizados, oferecendo benefícios como 100% de autenticidade, frete
              grátis e devoluções gratuitas.
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <BadgeCheck className="h-5 w-5 shrink-0 text-brand" />
                <span>
                  <strong>100% autêntico</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Produtos com este selo são 100% autênticos, fornecidos diretamente por
                    proprietários de marcas ou revendedores autorizados.
                  </span>
                </span>
              </li>
              <li className="flex gap-2">
                <Shield className="h-5 w-5 shrink-0 text-brand" />
                <span>
                  <strong>Devolução gratuita em 30 dias</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Devoluções gratuitas no período de 30 dias após receber seu produto. Mudança de
                    ideia é aplicável.
                  </span>
                </span>
              </li>
              <li className="flex gap-2">
                <Truck className="h-5 w-5 shrink-0 text-brand" />
                <span>
                  <strong>Frete grátis</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    O frete grátis é garantido para produtos elegíveis com um gasto mínimo.
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Share modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-50">
          <button
            aria-label="Fechar"
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setShareOpen(false)}
          />
          <div role="dialog" aria-modal="true" aria-label="Compartilhar" className="absolute bottom-0 left-1/2 max-h-[85svh] w-full max-w-md -translate-x-1/2 overflow-y-auto rounded-t-2xl bg-background p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Compartilhar</h2>
              <button aria-label="Fechar" onClick={() => setShareOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="no-scrollbar mt-4 flex gap-4 overflow-x-auto">
              {["Copiar Link", "WhatsApp", "Instagram Direct", "Facebook", "Telegram"].map(
                (label) => (
                  <button
                    key={label}
                    onClick={async () => setShareFeedback(await shareStoreLink(product.title, label))}
                    className="flex w-14 shrink-0 flex-col items-center gap-1 text-[10px]"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-muted">
                      {label === "Copiar Link" ? (
                        <Copy className="h-5 w-5" />
                      ) : (
                        <Share2 className="h-5 w-5" />
                      )}
                    </span>
                    {label}
                  </button>
                ),
              )}
            </div>
            {shareFeedback && <p role="status" className="mt-3 text-xs">{shareFeedback}</p>}
            <button
              className="mt-4 w-full rounded-full border border-border py-2.5 text-sm font-semibold"
              onClick={() => setShareOpen(false)}
            >
              Cancelar
            </button>
            <button onClick={() => { setShareOpen(false); setInfoOpen("Denunciar"); }} className="mt-2 w-full py-1 text-xs text-muted-foreground">Denunciar</button>
          </div>
        </div>
      )}</>);
}
