import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {  useNavigate, useHydrated, useLocation } from "@tanstack/react-router";

import {  getProduct, getStoreSuggestions, product as defaultProduct, type Product } from "@/data/products";
import { emptyUnitPicks, resolveUnitVariation, unitChoices } from "@/lib/unit-selection";
import { useDialogFocus } from "@/lib/dialog-focus";
import { useCart } from "@/lib/cart";
import { useEditorPreviewVersion } from "@/lib/editor-preview";
import { trackAddToCart,  trackInitiateCheckout } from "@/lib/tiktok";


import { STORE_ENTRY_PRODUCT_ID } from "@/lib/store-entry";
import {   previousProductDestination } from "@/lib/product-navigation";





import {   useCountdown,  } from "./product-shared";

export function useProductModel({ product = getProduct(STORE_ENTRY_PRODUCT_ID) ?? defaultProduct, chooseOptions = false }: { product?: Product; chooseOptions?: boolean }) {
useEditorPreviewVersion();
const hydrated = useHydrated();
const { recommendations } = getStoreSuggestions();
const TABS = ["Visão geral", ...(product.creatorVideos.length ? ["Conteúdo de criadores"] : []), ...(product.reviews.length ? ["Opiniões"] : []), "Descrição"];
const hasMainVideo = product.id === defaultProduct.id;
const [slide, setSlide] = useState(0);
const [cartOpen, setCartOpen] = useState(false);
const [protectionOpen, setProtectionOpen] = useState(false);
const [shareOpen, setShareOpen] = useState(false);
const [sheetOpen, setSheetOpen] = useState(chooseOptions);
const [sheetQty, setSheetQty] = useState(1);
const [sheetMode, setSheetMode] = useState<"cart" | "buy">("cart");
const [variation, setVariation] = useState(0);
const [unitPicks, setUnitPicks] = useState<(string | null)[]>(() => emptyUnitPicks(product.variations[0]));
const [extraSel, setExtraSel] = useState<Record<string, number>>({});
const extraLabel = (product.optionGroups ?? []).map((g) => g.values[extraSel[g.name] ?? 0]).filter(Boolean).join(", ");
const extraCode = (product.optionGroups ?? []).reduce((acc, g) => acc * 100 + (extraSel[g.name] ?? 0), 0);
const [descExpanded, setDescExpanded] = useState(false);
const [reviewsExpanded, setReviewsExpanded] = useState(false);
const [reviewVideoOpen, setReviewVideoOpen] = useState<string | null>(null);
const [openSection, setOpenSection] = useState<string | null>(null);
const [activeTab, setActiveTab] = useState(TABS[0]);
const [showTop, setShowTop] = useState(false);
const [videoOpen, setVideoOpen] = useState<number | null>(null);
const [photoOpen, setPhotoOpen] = useState<string | null>(null);
const [photoImages, setPhotoImages] = useState<string[]>([]);
const [saved, setSaved] = useState(false);
const [infoOpen, setInfoOpen] = useState<string | null>(null);
const [shareFeedback, setShareFeedback] = useState("");
const [claimedOffers, setClaimedOffers] = useState<string[]>([]);
const photoTouch = useRef<number | null>(null);
const [added, setAdded] = useState(false);
const [busy, setBusy] = useState(false);
const {
    cartItems: items,
    cartCount: count,
    addItem,
    removeItem,
    setQuantity,
    startDirectPurchase,
    endDirectPurchase,
  } = useCart();
const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
const navigate = useNavigate();
const location = useLocation();
const backDestination = previousProductDestination(location.search);
const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
const galleryRef = useRef<HTMLDivElement | null>(null);
const galleryGesture = useRef<{ x: number; y: number; scrollLeft: number; moved: boolean } | null>(null);
const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
const timer = useCountdown(10 * 60);
useDialogFocus(sheetOpen || shareOpen || cartOpen || protectionOpen || videoOpen !== null || photoOpen !== null || reviewVideoOpen !== null);
useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSheetOpen(false);
      setCartOpen(false);
      setShareOpen(false);
      setProtectionOpen(false);
      setVideoOpen(null);
      setPhotoOpen(null);
      setReviewVideoOpen(null);
      setInfoOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
useEffect(() => {
    return () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    };
  }, []);
const visibleReviews = useMemo(
    () => (reviewsExpanded ? product.reviews : product.reviews.slice(0, 5)),
    [reviewsExpanded, product],
  );
const scrollTo = (tab: string) => {
    setActiveTab(tab);
    if (tab === "Visão geral") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    sectionRefs.current[tab]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
const selectedColor = product.variations[variation] ?? product.variations[0];
const variationGroups = [...new Set(product.variations.flatMap((v) => (v.group ? [v.group] : [])))];
const unitPrice = selectedColor?.price ?? product.price;
const unitOriginal = selectedColor?.originalPrice ?? product.originalPrice;
const unitDiscount = selectedColor?.price != null && unitOriginal > 0 ? Math.round((1 - unitPrice / unitOriginal) * 100) : product.discountPercent;
const perUnit = (selectedColor?.units?.length ?? 0) > 0;
const unitOptions = perUnit ? unitChoices(product.variations) : [];
const picksComplete = !perUnit || resolveUnitVariation(product.variations, selectedColor?.group, unitPicks) === variation;
const unitLabel = product.unitLabel ?? "Unidade";
const selectedName = picksComplete ? selectedColor?.name ?? "" : `${selectedColor?.group ?? ""} · escolha ${unitPicks.length > 1 ? "as cores" : "a cor"}`;
const galleryImages =
    selectedColor?.images && selectedColor.images.length > 0
      ? selectedColor.images
      : product.images;
const moveGallery = (direction: number) => {
    const next = Math.max(0, Math.min(galleryImages.length + (hasMainVideo ? 1 : 0) - 1, slide + direction));
    galleryRef.current?.scrollTo({ left: next * galleryRef.current.clientWidth, behavior: "smooth" });
  };
const openPhoto = (src: string, images: string[]) => { setPhotoImages(images); setPhotoOpen(src); };
const currentGalleryPhoto = () => {
    const photoIndex = Math.max(0, Math.min(galleryImages.length - 1, slide - (hasMainVideo ? 1 : 0)));
    return galleryImages[photoIndex] ?? galleryImages[0] ?? "";
  };
const movePhoto = (direction: number) => {
    if (!photoOpen || !photoImages.length) return;
    const index = photoImages.indexOf(photoOpen);
    setPhotoOpen(photoImages[(index + direction + photoImages.length) % photoImages.length] ?? photoOpen);
  };
const selectColor = (i: number) => {
    setVariation(i);
    setSlide(0);
    galleryRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    void import("@/lib/analytics").then((m) => m.logStoreEvent("SelectColor"));
  };
const selectGroup = (group: string) => {
    if (group === selectedColor?.group) return;
    const first = product.variations.findIndex((v) => v.group === group);
    selectColor(first);
    setUnitPicks(emptyUnitPicks(product.variations[first]));
  };
const pickUnit = (unit: number, name: string) => {
    const next = unitPicks.map((pick, i) => (i === unit ? name : pick));
    setUnitPicks(next);
    const match = resolveUnitVariation(product.variations, selectedColor?.group, next);
    if (match >= 0) selectColor(match);
  };
const colorItem = () => ({
    id: `${product.id}-${product.optionGroups?.length ? variation * 100 ** product.optionGroups.length + extraCode : variation}`,
    title: `${product.title} — ${selectedColor?.name ?? ""}${extraLabel ? `, ${extraLabel}` : ""}`,
    image: galleryImages[0] ?? product.images[0] ?? "",
    price: unitPrice,
    originalPrice: unitOriginal,
  });
const addCurrent = (qty = 1) => {
    endDirectPurchase();
    const item = colorItem();
    addItem(item, qty);
    trackAddToCart({ id: item.id, title: item.title, price: unitPrice, quantity: qty });
    setAdded(true);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 3200);
  };
const buyNow = async (qty = 1) => {
    if (busy) return;
    setBusy(true);
    const item = colorItem();
    startDirectPurchase(item, qty);
    // A slow/blocked tracking request must never trap a buyer on the offer.
    void trackInitiateCheckout([
      { id: item.id, title: item.title, price: unitPrice, quantity: qty },
    ]).catch(() => {});
    try {
      await navigate({ to: "/checkout", search: (prev) => prev });
    } catch {
      window.location.assign(`/checkout${window.location.search}`);
    } finally {
      setBusy(false);
    }
  };
const handleGallery0 = (e: React.PointerEvent<HTMLDivElement>) => {
              galleryGesture.current = { x: e.clientX, y: e.clientY, scrollLeft: galleryRef.current?.scrollLeft ?? 0, moved: false };
            };
const handleGallery1 = (e: React.PointerEvent<HTMLDivElement>) => {
              const g = galleryGesture.current;
              if (!g || g.moved) return;
              const scrolled = Math.abs((galleryRef.current?.scrollLeft ?? 0) - g.scrollLeft);
              if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 10 || scrolled > 4) g.moved = true;
            };
const handleGallery2 = (e: React.PointerEvent<HTMLDivElement>) => {
              const g = galleryGesture.current;
              if (g && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 10) g.moved = true;
            };
const handleGallery3 = () => {
              const g = galleryGesture.current;
              if (g) g.moved = true;
            };
const handleGallery4 = (e: React.PointerEvent<HTMLDivElement>) => {
              const g = galleryGesture.current;
              galleryGesture.current = null;
              if (g?.moved) {
                e.preventDefault();
                e.stopPropagation();
              }
            };
const handleGallery5 = useCallback((el: HTMLElement | null) => { sectionRefs.current["Visão geral"] = el; }, []);
const handleGallery6 = useCallback((el: HTMLElement | null) => { sectionRefs.current["Conteúdo de criadores"] = el; }, []);
const handleGallery7 = useCallback((el: HTMLElement | null) => { sectionRefs.current["Opiniões"] = el; }, []);
const handleGallery8 = useCallback((el: HTMLElement | null) => { sectionRefs.current["Descrição"] = el; }, []);
const handleGallery9 = useCallback((el: HTMLElement | null) => { sectionRefs.current["Recomendações"] = el; }, []);
const handleGallery10 = (event: React.TouchEvent<HTMLImageElement>) => { photoTouch.current = event.touches[0]?.clientX ?? null; };
const handleGallery11 = (event: React.TouchEvent<HTMLImageElement>) => { const end = event.changedTouches[0]?.clientX; if (photoTouch.current !== null && end !== undefined && Math.abs(end - photoTouch.current) > 40) movePhoto(end < photoTouch.current ? 1 : -1); photoTouch.current = null; };
return { handleGallery0, handleGallery1, handleGallery2, handleGallery3, handleGallery4, handleGallery5, handleGallery6, handleGallery7, handleGallery8, handleGallery9, handleGallery10, handleGallery11, backDestination, product, setShareOpen, count, galleryRef, setSlide, galleryGesture, hasMainVideo, setInfoOpen, galleryImages, selectedColor, openPhoto, currentGalleryPhoto, slide, moveGallery, setProtectionOpen, unitDiscount, unitPrice, unitOriginal, saved, setSaved, setSheetMode, setSheetOpen, selectedName, extraLabel, sectionRefs, setClaimedOffers, claimedOffers, TABS, scrollTo, activeTab, setVideoOpen, visibleReviews, setReviewVideoOpen, setReviewsExpanded, reviewsExpanded, navigate, descExpanded, setDescExpanded, setOpenSection, openSection, recommendations, busy, hydrated, added, showTop, sheetOpen, variation, timer, variationGroups, perUnit, selectGroup, selectColor, unitPicks, unitLabel, unitOptions, pickUnit, extraSel, setExtraSel, setSheetQty, sheetQty, picksComplete, sheetMode, buyNow, addCurrent, cartOpen, setCartOpen, items, setQuantity, removeItem, subtotal, videoOpen, photoOpen, setPhotoOpen, photoTouch, movePhoto, photoImages, reviewVideoOpen, protectionOpen, shareOpen, setShareFeedback, shareFeedback, infoOpen };
}
