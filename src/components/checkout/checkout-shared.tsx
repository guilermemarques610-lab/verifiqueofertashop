import { readText } from "@/lib/payment-response";

import {  Link } from "@tanstack/react-router";


import { useEffect,   useState, type ReactNode } from "react";

import { currency,  shippingOptions } from "@/data/products";




import pixLogo from "@/assets/pix-logo/pix-simbolo.png.asset.json";
import { Button } from "@/components/ui/button";











export type FieldId =
  | "nome"
  | "telefone"
  | "email"
  | "cep"
  | "estado"
  | "cidade"
  | "bairro"
  | "endereco"
  | "numero"
  | "complemento"
  | "cpf";

export type Address = Record<FieldId, string>;

export const emptyAddress: Address = {
  nome: "",
  telefone: "",
  email: "",
  cep: "",
  estado: "",
  cidade: "",
  bairro: "",
  endereco: "",
  numero: "",
  complemento: "",
  cpf: "",
};

export const SHIPPING_OPTIONS = shippingOptions;

export const DEFAULT_SHIPPING = "2";

export const REQUIRED_FIELDS: FieldId[] = [
  "nome",
  "cpf",
  "telefone",
  "cep",
  "endereco",
  "numero",
  "bairro",
  "cidade",
  "estado",
];

export const maskTelefone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 10)
    return d.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "");
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "");
};

export const maskCep = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 8);
  return d.length <= 5 ? d : `${d.slice(0, 5)}-${d.slice(5)}`;
};

export const maskCpfCnpj = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 14);
  if (d.length <= 11) {
    return d
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})$/, "$1.$2.$3-$4");
  }
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
};

export const validarCPF = (s: string) => {
  const raw = s.replace(/\D/g, "");
  if (raw.length !== 11 || /^(\d)\1{10}$/.test(raw)) return false;
  const d = raw.split("").map(Number);
  let s1 = 0;
  for (let i = 0; i < 9; i++) s1 += (d[i] ?? 0) * (10 - i);
  let r1 = (s1 * 10) % 11;
  if (r1 >= 10) r1 = 0;
  if (r1 !== (d[9] ?? -1)) return false;
  let s2 = 0;
  for (let i = 0; i < 10; i++) s2 += (d[i] ?? 0) * (11 - i);
  let r2 = (s2 * 10) % 11;
  if (r2 >= 10) r2 = 0;
  return r2 === (d[10] ?? -1);
};

export const validarCNPJ = (s: string) => {
  const raw = s.replace(/\D/g, "");
  if (raw.length !== 14 || /^(\d)\1{13}$/.test(raw)) return false;
  const d = raw.split("").map(Number);
  const calc = (len: number) => {
    let sum = 0;
    let pos = len - 7;
    for (let i = len; i >= 1; i--) {
      sum += (d[len - i] ?? 0) * pos--;
      if (pos < 2) pos = 9;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === (d[12] ?? -1) && calc(13) === (d[13] ?? -1);
};

export const FIELD_LABEL: Partial<Record<FieldId, string>> = {
  estado: "o estado",
  cidade: "a cidade",
  bairro: "o bairro",
  endereco: "o endereço",
};

export function validarCampo(id: FieldId, raw: string): string | null {
  const v = raw.trim();
  if (id === "email") {
    if (!v) return "Informe seu e-mail para gerar o Pix.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "E-mail inválido. Ex: nome@dominio.com";
  } else if (id === "telefone") {
    const nums = v.replace(/\D/g, "");
    if (!nums) return "Informe seu telefone.";
    if (nums.length < 10 || nums.length > 11) return "Telefone incompleto. Use (DDD) + número.";
    if (+nums.slice(0, 2) < 11) return "DDD inválido.";
  } else if (id === "nome") {
    if (!v) return "Informe seu nome completo.";
    if (v.split(/\s+/).filter((p) => p.length >= 2).length < 2) return "Digite nome e sobrenome.";
  } else if (id === "cpf") {
    const nums = v.replace(/\D/g, "");
    if (!nums) return "Informe seu CPF.";
    if (nums.length <= 11) {
      if (!validarCPF(nums)) return "CPF inválido. Verifique o número.";
    } else if (!validarCNPJ(nums)) return "CNPJ inválido. Verifique o número.";

  } else if (id === "cep") {
    if (!v) return "Informe seu CEP.";
    if (v.replace(/\D/g, "").length !== 8) return "CEP inválido. O CEP deve ter 8 dígitos.";
  } else if (id === "numero") {
    if (!v) return 'Adicione o número da casa. Se não tem número, escreva "SN".';
    if (v.length > 10) return "Número inválido. Informe apenas o número da casa.";
  } else if (id === "endereco") {
    if (!v) return "Endereço inválido. Informe o nome da rua ou avenida.";
    if (v.length < 3) return "Endereço incompleto. Informe o nome completo da rua ou avenida.";
  } else if (id === "estado") {
    if (!v) return "Informe o estado (UF).";
    if (!/^[A-Za-z]{2}$/.test(v)) return "Estado inválido. Use a sigla, ex: SP.";
  } else if (id === "cidade") {
    if (!v) return "Informe a cidade.";
    if (v.length < 2) return "Cidade inválida. Verifique o nome da cidade.";
  } else if (id === "bairro") {
    if (!v) return "Informe o bairro.";
    if (v.length < 2) return "Bairro inválido. Verifique o nome do bairro.";
  } else if (id !== "complemento") {
    if (!v) return `Informe ${readText(FIELD_LABEL[id]) || "o campo"}.`;
  }
  return null;
}

export function useCouponCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  if (left <= 0) return null;
  const hh = String(Math.floor(left / 3600)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export const ttkInput =
  "w-full border-0 border-b border-input bg-transparent py-2 text-[15px] outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-brand";

export function Field({
  id,
  type = "text",
  label,
  placeholder,
  value,
  error,
  onChange,
  onBlur,
  last,
  inputMode,
  maxLength,
}: {
  id: FieldId;
  type?: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string | undefined;
  onChange: (v: string) => void;
  onBlur?: () => void;
  last?: boolean;
  inputMode?: "numeric";
  maxLength?: number;
}) {
  return (
    <div className={`px-4 py-3 ${last ? "" : "border-b border-muted"}`}>
      <label htmlFor={id} className="mb-1 block text-[12px] font-semibold text-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete={({ nome: "name", email: "email", endereco: "address-line1", numero: "address-line2", bairro: "address-level3", complemento: "address-line2" } as Partial<Record<FieldId, string>>)[id]}
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        className={ttkInput}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
      {error && <small id={`${id}-error`} role="alert" className="mt-1 block text-[11px] font-medium text-destructive">{error}</small>}
    </div>
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-[12px] font-semibold text-foreground">
      {children}
    </label>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");
export function PixTikTokScreen({
  total, pixCode, pixAviso, copiado, onCopy, orderId, items,
}: {
  total: number; pixCode: string | null; pixAviso: string | null; copiado: boolean;
  onCopy: () => void; orderId: string | null;
  items: { id: string; title: string; quantity: number; price: number }[];
}) {
  const [deadline] = useState(() => Date.now() + 24 * 60 * 60 * 1000);
  const [now, setNow] = useState(() => Date.now());
  const [showOrder, setShowOrder] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, Math.floor((deadline - now) / 1000));
  const timer = `${pad(Math.floor(left / 3600))}:${pad(Math.floor((left % 3600) / 60))}:${pad(left % 60)}`;
  const prazo = new Date(deadline).toLocaleString("pt-BR", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).replace(/ de (\d{4}),?/, " de $1,");

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="absolute inset-x-0 top-0 h-[360px] bg-[image:var(--tts-header-gradient)]" />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-4 pb-6">
        <header className="relative flex h-14 items-center justify-center">
          <Link to="/loja" aria-label="Voltar" className="absolute left-0 grid h-10 w-10 place-items-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </Link>
          <h1 className="text-[17px] font-bold">Código do pagamento</h1>
        </header>

        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-[22px] font-extrabold leading-tight">Aguardando o pagamento</p>
            <p className="text-[22px] font-extrabold leading-tight">{currency(total)}</p>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tts-clock text-background">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 6v6l4 3" /></svg>
          </span>
        </div>
        <p className="mt-4 flex items-center gap-2 text-[14px] text-muted-foreground">
          Vence em
          <span className="inline-flex items-center gap-1 rounded bg-tts-timer px-1.5 py-0.5 text-[13px] font-semibold text-background">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.4l3 1.8-.8 1.3-3.7-2.2V7h1.5v5.4z" /></svg>
            {timer}
          </span>
        </p>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Prazo <span className="font-medium text-foreground">{prazo}</span>
        </p>

        <div className="mt-5 rounded-lg bg-background p-4 shadow-sm">
          <div className="flex items-center gap-3">
                        <span className="grid h-8 w-auto min-w-9 place-items-center rounded border border-border px-1.5">
              <img src={pixLogo.url} alt="" aria-hidden="true" className="h-4 w-auto" draggable={false} />
            </span>
            <span className="text-[15px] font-medium">Pix</span>
          </div>
          {pixCode ? (
            <>
              <p id="pix-copy-code" className="mt-5 overflow-x-auto whitespace-nowrap text-[22px] font-medium select-text">{pixCode}</p>
              <Button
                type="button"
                onClick={onCopy}
                variant="ghost"
                className={`mt-5 h-auto flex w-full items-center justify-center gap-2 rounded-md py-2.5 text-[16px] font-medium ${
                  copiado ? "bg-pix-copied text-pix-copied-foreground hover:bg-pix-copied" : "bg-pix-copy text-pix-copy-foreground hover:bg-pix-copy"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" /></svg>
                {copiado ? "Copiado!" : "Copiar"}
              </Button>
            </>
          ) : (
            <p className="mt-5 text-[13px] text-muted-foreground">{pixAviso ?? "Gerando o código Pix..."}</p>
          )}
        </div>
        {pixCode && pixAviso && <p className="mt-3 text-[12px] text-muted-foreground">{pixAviso}</p>}

        <p className="mt-5 text-[12px] leading-snug">
          A confirmação é automática — deixe esta tela aberta após pagar.
        </p>

        <h2 className="mt-10 text-[19px] font-extrabold">Como fazer pagamentos com Pix?</h2>
        <p className="mt-2 text-[14px] leading-snug">
          Copie o código de pagamento acima, selecione Pix no seu app de internet ou de banco e cole o código.
        </p>

        {showOrder && (
          <div id="pix-order-summary" className="mt-6 rounded-lg border border-border p-4">
            <p className="text-[13px] font-bold">Itens do pedido{orderId ? ` · ${orderId.slice(0, 8).toUpperCase()}` : ""}</p>
            <ul className="mt-2 space-y-1">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-[12px]">
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{item.title} × {item.quantity}</span>
                  <span className="font-semibold">{currency(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button
          type="button"
          onClick={() => setShowOrder((v) => !v)}
          variant="secondary"
          aria-expanded={showOrder}
          aria-controls="pix-order-summary"
          className={`${showOrder ? "mt-6" : "mt-auto"} h-auto w-full rounded-md py-3 text-[16px] font-medium`}
        >
          {showOrder ? "Ocultar pedido" : "Ver pedido"}
        </Button>
      </div>
    </div>
  );
}
