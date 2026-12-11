import { z } from "zod";
import {   useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { isEditorPreview, useEditorPreviewVersion } from "@/lib/editor-preview";
import { useEffect, useMemo, useRef, useState } from "react";

import {  orderBumpsForItems } from "@/data/products";
import { useCart } from "@/lib/cart";
import { getSessionId, logStoreEvent, usePresence, type Stage } from "@/lib/analytics";
import { criarCobrancaPix, consultarPagamentoPix } from "@/lib/pix.functions";
import {
  identifyTikTok,
  readClickIds,
  trackAddPaymentInfo,
  trackPlaceAnOrder,
} from "@/lib/tiktok";




import { paymentCustomerErrors } from "@/lib/payment-customer";
import { useDialogFocus } from "@/lib/dialog-focus";
import { readCheckoutAddress, saveCheckoutAddress } from "@/lib/checkout-address";
import { saveLastOrder, saveTrackingCandidate, readPaidOrders } from "@/lib/last-order";
import { getPostPurchaseDestination } from "@/lib/post-purchase-flow";
import { copyTextToClipboard } from "@/lib/clipboard";
import { initiateVantraCheckout, linkVantraOrder, readVantraAdvertising } from "@/lib/vantra";
import { campaignDestination, purchaseMetadata } from "@/lib/vantra-model";
import { FieldId, Address, emptyAddress, SHIPPING_OPTIONS, DEFAULT_SHIPPING, REQUIRED_FIELDS,       validarCampo, useCouponCountdown,   } from "./checkout-shared";

export function useCheckoutModel({ variant = "02" }: { variant?: "01" | "02" }) {
useEditorPreviewVersion();
const { items, subtotal, count, setQuantity, removeItem, addOrderItem, loaded: cartLoaded } = useCart();
const { origem } = useSearch({ strict: false });
const [placedStage, setPlacedStage] = useState<Stage>("checkout");
usePresence(placedStage);
const coupon = useCouponCountdown(5 * 60 * 60);
const [form, setForm] = useState<Address>(emptyAddress);
const [saved, setSaved] = useState<Address | null>(null);
const [addressLoaded, setAddressLoaded] = useState(false);
useEffect(() => {
    const address = readCheckoutAddress();
    if (address) {
      setForm(address);
      setSaved(address);
    }
    setAddressLoaded(true);
  }, []);
const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});
const [addressOpen, setAddressOpen] = useState(false);
const [cepMsg, setCepMsg] = useState<{ text: string; kind: "info" | "ok" | "error" } | null>(null);
const [shipping, setShipping] = useState<string | null>(DEFAULT_SHIPPING);
const shippingLoading = false;
const [summaryOpen, setSummaryOpen] = useState(true);
const [cardModal, setCardModal] = useState(false);
const [infoOpen, setInfoOpen] = useState<string | null>(null);
const [toast, setToast] = useState<string | null>(null);
const [processing, setProcessing] = useState(false);
const [placed, setPlaced] = useState(false);
const [orderId, setOrderId] = useState<string | null>(null);
const transactionId = useRef<string | null>(null);
const [pixCode, setPixCode] = useState<string | null>(null);
const [pixImage, setPixImage] = useState<string | null>(null);
const [pixAviso, setPixAviso] = useState<string | null>(null);
const [pixCopiado, setPixCopiado] = useState(false);
const [pago, setPago] = useState(false);
const lastCep = useRef("");
const currentCep = useRef("");
const paymentAttempt = useRef<string | null>(null);
const trackingToken = useRef<string | null>(null);
const processingRef = useRef(false);
const autoOfferStarted = useRef(false);
useDialogFocus(addressOpen);
const pedidoTracked = useRef<{ id: string; title: string; price: number; quantity: number }[]>([]);
const pedidoValor = useRef(0);
const compraEnviada = useRef<string | null>(null);
const gerarPix = useServerFn(criarCobrancaPix);
const conferirPix = useServerFn(consultarPagamentoPix);
const passos = useRef<Set<string>>(new Set());
const passo = (nome: string) => {
    if (passos.current.has(nome)) return;
    passos.current.add(nome);
    void logStoreEvent(nome);
  };
useEffect(() => {
    initiateVantraCheckout(origem === "oferta");
    passo("Etapa:checkout_aberto");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
const [avisoEndereco, setAvisoEndereco] = useState(false);
useEffect(() => {
    if (saved || placed) return;
    const ativar = () => {
      setAvisoEndereco((v) => {
        if (!v) passo("Etapa:aviso_endereco_mostrado");
        return true;
      });
    };
    window.addEventListener("touchstart", ativar, { passive: true });
    window.addEventListener("wheel", ativar, { passive: true });
    return () => {
      window.removeEventListener("touchstart", ativar);
      window.removeEventListener("wheel", ativar);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saved, placed]);
useEffect(() => {
    if (!pixCode) {
      setPixImage(null);
      return;
    }
    let ativo = true;
    void (async () => {
      try {
        const QR = await import("qrcode");
        const url = await QR.toDataURL(pixCode, { width: 460, margin: 1 });
        if (ativo) setPixImage(url);
      } catch {
        /* sem imagem, o copia e cola continua funcionando */
      }
    })();
    return () => {
      ativo = false;
    };
  }, [pixCode]);
const paidOrderDetails = useRef({ email: "", items });
useEffect(() => {
    paidOrderDetails.current = { email: form.email || saved?.email || "", items };
  }, [form.email, saved?.email, items]);
useEffect(() => {
    if (!placed || !orderId || pago) return;
    let ativo = true;
    const checar = async () => {
      try {
        const res = await conferirPix({ data: { orderId, ...(trackingToken.current ? { trackingToken: trackingToken.current } : {}) } });
        if (ativo && res.paid) {
          const paidOrder = paidOrderDetails.current;
          saveLastOrder({ id: orderId, total: pedidoValor.current, email: paidOrder.email,
            ...(transactionId.current ? { transactionId: transactionId.current } : {}),
            ...(trackingToken.current ? { trackingToken: trackingToken.current } : {}),
            items: paidOrder.items.map(({ id, title, quantity, price }) => ({ id, title, quantity, price })),
          });
          setPago(true);
          // Compra também pelo navegador (mesmo event_id do servidor: sem duplicar).
          if (compraEnviada.current !== orderId) {
            compraEnviada.current = orderId;
            window.__lovableEvents?.track?.("project.pix_payment_confirmed", {});
          }
          const postPurchaseDestination = getPostPurchaseDestination(paidOrder.items);
          if (postPurchaseDestination) {
            window.location.replace(campaignDestination(postPurchaseDestination, window.location.search));
          } else if (res.trackingReady && trackingToken.current) {
            window.location.replace(`${campaignDestination("/rastreio", window.location.search)}#pedido=${encodeURIComponent(orderId)}&acesso=${trackingToken.current}`);
          }
        }
      } catch {
        /* silencioso: o cliente continua vendo o Pix */
      }
    };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => { await checar(); if (ativo) timer = setTimeout(() => void poll(), 6000); };
    void poll();
    return () => {
      ativo = false;
      if (timer) clearTimeout(timer);
    };
  }, [placed, orderId, pago, conferirPix]);
const copiarPix = async () => {
    if (!pixCode) return;
    if (!(await copyTextToClipboard(pixCode))) {
      showToast("Não foi possível copiar. Selecione o código Pix e copie manualmente.");
      return;
    }
    passo("Etapa:pix_copiado");
    setPixCopiado(true);
    showToast("Código Pix copiado");
    setTimeout(() => setPixCopiado(false), 2500);
  };
const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };
const originalTotal = useMemo(
    () => items.reduce((acc, i) => acc + i.originalPrice * i.quantity, 0),
    [items],
  );
const discount = Math.max(0, originalTotal - subtotal);
const shippingOption = SHIPPING_OPTIONS.find((o) => o.id === shipping) ?? null;
const shippingCost = shippingOption ? shippingOption.preco : 0;
const total = subtotal + shippingCost;
const itemsLabel = `${count} ${count === 1 ? "item" : "itens"}`;
const checkoutOffers = useMemo(() => orderBumpsForItems(items), [items]);
const setField = (id: FieldId, value: string) => {
    if (value.trim()) { passo("FormStarted"); passo(`Campo:${id}`); }
    setForm((f) => ({ ...f, [id]: value }));
    setErrors((e) => ({ ...e, [id]: undefined }));
  };
const blurField = (id: FieldId) => {
    const msg = validarCampo(id, form[id]);
    if (msg) passo(`ErroCampo:${id}`);
    setErrors((e) => ({ ...e, [id]: msg ?? undefined }));
  };
const lookupCep = async (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    currentCep.current = digits;
    if (digits.length !== 8) {
      setCepMsg(null);
      return;
    }
    if (digits === lastCep.current) return;
    lastCep.current = digits;
    setCepMsg({ text: "Buscando seu endereço...", kind: "info" });
    type Cep = { uf: string; localidade: string; bairro: string; logradouro: string };
    const buscar = async (): Promise<Cep> => {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: AbortSignal.timeout(2500) });
        const data = z.object({"uf":z.string().optional(),"localidade":z.string().optional(),"bairro":z.string().optional(),"logradouro":z.string().optional(),"erro":z.boolean().optional()}).parse((await res.json()));
        if (!res.ok || data.erro) throw new Error("CEP não encontrado");
        return {
          uf: data.uf ?? "",
          localidade: data.localidade ?? "",
          bairro: data.bairro ?? "",
          logradouro: data.logradouro ?? "",
        };
      } catch {
        // Segunda fonte, para o cliente não travar se a primeira falhar
        const res = await fetch(`https://brasilapi.com.br/api/cep/v1/${digits}`, { signal: AbortSignal.timeout(2500) });
        if (!res.ok) throw new Error("CEP não encontrado");
        const b = z.object({"state":z.string().optional(),"city":z.string().optional(),"neighborhood":z.string().optional(),"street":z.string().optional()}).parse((await res.json()));
        return {
          uf: b.state ?? "",
          localidade: b.city ?? "",
          bairro: b.neighborhood ?? "",
          logradouro: b.street ?? "",
        };
      }
    };
    try {
      const data = await buscar();
      if (currentCep.current !== digits) return;
      setForm((f) => ({
        ...f,
        endereco: data.logradouro.trim() || f.endereco,
        bairro: data.bairro.trim() || f.bairro,
        cidade: data.localidade.trim() || f.cidade,
        estado: data.uf.trim().toUpperCase() || f.estado,
      }));
      // Some com os avisos vermelhos do que acabou de ser preenchido
      setErrors((e) => {
        const next = { ...e };
        for (const id of ["cep", "endereco", "bairro", "cidade", "estado"] as FieldId[]) {
          delete next[id];
        }
        return next;
      });

      passo("Etapa:cep_encontrado");
      setCepMsg({ text: "Endereço preenchido. Só falta o número da casa.", kind: "ok" });
      if (typeof document !== "undefined") {
        const numero = document.getElementById("numero");
        if (numero instanceof HTMLInputElement) numero.focus();
      }
    } catch {
      if (currentCep.current !== digits) return;
      lastCep.current = "";
      passo("Etapa:cep_nao_encontrado");
      setCepMsg({
        text: "Não achamos esse CEP. Confira os números ou preencha o endereço abaixo.",
        kind: "error",
      });
    }
  };
const validarTudo = () => {
    const next: Partial<Record<FieldId, string>> = {};
    for (const id of [...REQUIRED_FIELDS, "email"] as FieldId[]) {
      const msg = validarCampo(id, form[id]);
      if (msg) next[id] = msg;
    }
    Object.assign(next, paymentCustomerErrors({ email: form.email, documento: form.cpf }));
    setErrors(next);
    if (Object.keys(next).length) requestAnimationFrame(() => document.getElementById(Object.keys(next)[0] ?? "nome")?.focus());
    return Object.keys(next).length === 0;
  };
const carregarFretes = () => setShipping((cur) => cur ?? DEFAULT_SHIPPING);
const salvarEndereco = () => {
    passo("CheckoutContinue");
    if (!validarTudo()) {
      passo("Etapa:endereco_recusado");
      return;
    }
    passo("Etapa:endereco_salvo");
    saveCheckoutAddress(form);
    setSaved({ ...form });
    setAddressOpen(false);
    carregarFretes();
  };
const finalizarCompra = async () => {
    if (processingRef.current) return;
    passo("Etapa:pedido_clicado");
    if (items.length === 0) {
      passo("Etapa:carrinho_vazio");
      showToast("Seu carrinho está vazio. Adicione um produto para continuar.");
      return;
    }
    if (!validarTudo()) {
      passo("Etapa:pedido_travado_no_endereco");
      setAddressOpen(true);
      return;
    }
    if (!shippingOption) {
      passo("Etapa:sem_frete");
      showToast("Selecione um frete antes de finalizar.");
      return;
    }
    passo("AddPaymentInfo");
    processingRef.current = true;
    setProcessing(true);
    const tracked = items.map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
    }));
    void identifyTikTok({
      email: form.email || saved?.email || undefined,
      phone: form.telefone || saved?.telefone || undefined,
    });
    pedidoTracked.current = tracked;
    pedidoValor.current = total;
    const pedido = {
      advertising: await readVantraAdvertising(),
      campaignParams: Object.fromEntries(new URLSearchParams(window.location.search)),
      parentOrder: (() => { if (origem !== "oferta") return undefined; const parent = readPaidOrders().toReversed().find(order => purchaseMetadata(order.items ?? []).role === "front"); return parent?.trackingToken ? {id:parent.id,trackingToken:parent.trackingToken} : undefined; })(),
      paymentAttempt: paymentAttempt.current ?? (paymentAttempt.current = crypto.randomUUID()),
      sessionId: getSessionId(),
      amount: total,
      shippingFee: shippingCost,
      shippingId: shippingOption.id,
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        quantity: item.quantity,
        price: item.price,
      })),
      customer: {
        nome: form.nome || saved?.nome || "",
        telefone: form.telefone || saved?.telefone || "",
        email: form.email || saved?.email || "",
        documento: form.cpf || saved?.cpf || "",
        cep: form.cep || saved?.cep || "",
        endereco: form.endereco || saved?.endereco || "",
        numero: form.numero || saved?.numero || "",
        complemento: form.complemento || saved?.complemento || "",
        bairro: form.bairro || saved?.bairro || "",
        cidade: form.cidade || saved?.cidade || "",
        estado: form.estado || saved?.estado || "",
        frete: shippingOption.titulo,
        ...readClickIds(),
      },
    };
    try {
      if (!trackingToken.current) trackingToken.current = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2, "0")).join("");
      if (isEditorPreview()) {
        const message = "Prévia do editor: nenhum Pix, pedido ou cobrança é criado aqui.";
        setPixAviso(message);
        showToast(message);
        return;
      }
      const res = await gerarPix({ data: { ...pedido, trackingToken: trackingToken.current } });
      if (!res.orderId || !res.qrcode) {
        passo("Etapa:pix_falhou");
        if (res.retryable) paymentAttempt.current = null;
        const message = res.aviso || "Não foi possível gerar o Pix agora.";
        setPixAviso(message);
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
          setAddressOpen(true);
          requestAnimationFrame(() => document.getElementById(Object.keys(res.fieldErrors ?? {})[0] ?? "email")?.focus());
        }
        showToast(message);
        return;
      }
      passo("Etapa:pix_gerado");
      window.__lovableEvents?.track?.("project.pix_generated", {});
      setOrderId(res.orderId);
      transactionId.current = res.transactionId ?? null;
      saveTrackingCandidate({
        id: res.orderId,
        total,
        email: form.email || saved?.email || "",
        ...(trackingToken.current ? { trackingToken: trackingToken.current } : {}),
        ...(res.transactionId ? { transactionId: res.transactionId } : {}),
        items: tracked,
      });
      if (res.transactionId) linkVantraOrder(res.transactionId);
      setPixCode(res.qrcode);
      setPixAviso(res.aviso);
      trackAddPaymentInfo(tracked, total, "Pix");
      trackPlaceAnOrder(tracked, total);
      setPlaced(true);
      setPlacedStage("pagamento");
      window.scrollTo(0, 0);
    } catch {
      passo("Etapa:pix_falhou");
      const message = "Não foi possível gerar o Pix agora. Confira sua conexão e tente novamente.";
      setPixAviso(message);
      showToast(message);
    } finally {
      processingRef.current = false;
      setProcessing(false);
    }
  };
useEffect(() => {
    if (origem !== "oferta" || autoOfferStarted.current || !cartLoaded || !addressLoaded || placed || processingRef.current) return;
    autoOfferStarted.current = true;
    void finalizarCompra();
    // finalizarCompra usa o estado hidratado acima; a trava impede repetição.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [origem, cartLoaded, addressLoaded, placed]);
const maskedPhone = (() => {
    const digits = (saved?.telefone ?? "").replace(/\D/g, "");
    if (digits.length <= 4) return saved?.telefone ?? "";
    return `(${digits.slice(0, 2)}) ${digits.slice(2, -4).replace(/\d/g, "*")}${digits.slice(-4)}`;
  })();
return { placed, variant, pago, total, pixCode, pixAviso, pixCopiado, copiarPix, orderId, items, pixImage, trackingToken, saved, passo, setAddressOpen, maskedPhone, itemsLabel, removeItem, setQuantity, discount, setSummaryOpen, summaryOpen, originalTotal, shippingCost, shippingLoading, shipping, setShipping, checkoutOffers, addOrderItem, setCardModal, setInfoOpen, finalizarCompra, processing, coupon, avisoEndereco, addressOpen, setAvisoEndereco, form, errors, setField, blurField, lookupCep, cepMsg, salvarEndereco, cardModal, infoOpen, toast };
}
