import { readText } from "@/lib/payment-response";
import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Template, fill } from "@/components/admin/email-templates-shared";

export function Campo({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block text-[11px] font-semibold text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

const inputCls = "w-full rounded-lg border border-input bg-background px-3 py-2 text-[13px]";

export function TemplateEditor({
  template,
  onSave,
  onDelete,
  saving,
  testRecipient,
  onTestRecipientChange,
  onManualTest,
  manualTesting,
}: {
  template: Template;
  onSave: (t: Template) => void;
  onDelete: () => void;
  saving: boolean;
  testRecipient: string;
  onTestRecipientChange: (recipient: string) => void;
  onManualTest: () => void;
  manualTesting: boolean;
}) {
  const [d, setD] = useState(template);
  const [device, setDevice] = useState<"pc" | "cel">("pc");
  const set = <K extends keyof Template>(k: K, v: Template[K]) => setD((p) => ({ ...p, [k]: v }));
  const txt = (k: keyof Template) => ({
    className: inputCls,
    value: readText(d[k]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, e.target.value),
  });

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="admin-card space-y-4 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <Campo label="Nome do modelo"><input {...txt("name")} /></Campo>
          <Campo label="ID do produto (opcional)">
            <input {...txt("product_id")} placeholder="vazio = modelo padrão" />
          </Campo>
          <Campo label="Assunto" full><input {...txt("subject")} /></Campo>
          <Campo label="Nome do remetente"><input {...txt("sender_name")} /></Campo>
          <Campo label="E-mail do remetente"><input {...txt("sender_email")} placeholder="contato@seudominio.com" /></Campo>
          <Campo label="Responder para (reply-to)" full><input {...txt("reply_to")} placeholder="seu-email@exemplo.com" /></Campo>
          <Campo label="Título" full><input {...txt("title")} /></Campo>
          <Campo label="Frase de destaque" full><input {...txt("highlight")} /></Campo>
          <Campo label="Texto do e-mail (use {{nome}}, {{pedido}}, {{itens}}, {{rastreio}})" full>
            <textarea {...txt("body")} rows={6} />
          </Campo>
          <Campo label="Texto do botão"><input {...txt("button_text")} /></Campo>
          <Campo label="Cor de destaque">
            <input
              type="color"
              className="h-[38px] w-full cursor-pointer rounded-lg border border-input bg-background p-1"
              value={d.accent_color}
              onChange={(e) => set("accent_color", e.target.value)}
            />
          </Campo>
          <Campo label="Link do botão (use {{link_rastreio}} para o rastreio)" full>
            <input {...txt("button_url")} placeholder="https://..." />
          </Campo>
          <Campo label="Texto do link alternativo" full><input {...txt("alt_link_text")} /></Campo>
          <Campo label="Assinatura" full><textarea {...txt("signature")} rows={2} /></Campo>
          <Campo label="Enviar após (horas da confirmação do pagamento)">
            <input
              type="number"
              min={0}
              step={0.5}
              className={inputCls}
              value={d.delay_hours}
              onChange={(e) => set("delay_hours", Number(e.target.value))}
            />
          </Campo>
          <Campo label="Enviar teste manual para o e-mail da sua conta" full>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                maxLength={255}
                className={inputCls}
                value={testRecipient}
                onChange={(event) => onTestRecipientChange(event.target.value)}
                placeholder="seu-email@exemplo.com"
                aria-label="E-mail da sua conta para o teste manual"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 gap-1.5"
                disabled={!d.enabled || !testRecipient.trim() || manualTesting}
                onClick={onManualTest}
              >
                <Send className="size-3.5" />
                {manualTesting ? "Enviando…" : "Enviar teste"}
              </Button>
            </div>
            <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
              Usa este modelo ativo já salvo, com dados de teste e sem consultar compras. Por segurança, o endereço precisa ser o da sua conta conectada.
            </span>
          </Campo>
        </div>
        <div className="flex flex-wrap gap-5 text-[12px]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={d.enabled} onChange={(e) => set("enabled", e.target.checked)} /> Ativo
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={d.is_default} onChange={(e) => set("is_default", e.target.checked)} /> Modelo padrão
          </label>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onSave(d)}
            disabled={saving}
            className="rounded-lg bg-brand px-4 py-2 text-[12px] font-bold text-brand-foreground disabled:opacity-60"
          >
            {saving ? "Salvando..." : "Salvar modelo"}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-border px-4 py-2 text-[12px] font-bold text-destructive"
          >
            Excluir
          </button>
        </div>
      </article>

      <article className="admin-card h-fit p-4 lg:sticky lg:top-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">{fill(d.subject)}</p>
            <p className="truncate text-[11px] text-muted-foreground">
              {d.sender_name} &lt;{d.sender_email || "seu domínio de e-mail"}&gt;
            </p>
          </div>
          <div className="flex shrink-0 gap-1">
            {([["pc", "Computador"], ["cel", "Celular"]] as const).map(([k, l]) => (
              <button
                key={k}
                type="button"
                onClick={() => setDevice(k)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${device === k ? "bg-foreground text-background" : "border border-border"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <EmailPreview d={d} narrow={device === "cel"} />
      </article>
    </div>
  );
}

/* Prévia fiel ao e-mail transacional, inclusive no cartão e no código de rastreio. */
export function EmailPreview({ d, narrow }: { d: Template; narrow: boolean }) {
  return (
    <div className="rounded-lg p-4" style={{ background: "#f4f4f5" }}>
      <div
        className="mx-auto"
        style={{
          maxWidth: narrow ? 340 : 480,
          background: "#ffffff",
          borderRadius: 16,
          boxShadow: "0 8px 24px rgba(24, 24, 27, 0.08)",
          color: "#18181b",
          fontFamily: "Arial, sans-serif",
          padding: narrow ? "28px 24px 24px" : "36px 32px 24px",
        }}
      >
        {d.title && <h2 style={{ fontSize: 22, lineHeight: "28px", fontWeight: 700, margin: "0 0 16px" }}>{fill(d.title)}</h2>}
        {d.highlight && <p style={{ color: "#3f3f46", fontSize: 14, fontWeight: 700, lineHeight: "22px", margin: "0 0 12px" }}>{fill(d.highlight)}</p>}
        {fill(d.body).split(/\n{2,}/).filter(Boolean).map((p, i) => (
          <p key={i} style={{ color: "#52525b", fontSize: 14, lineHeight: "22px", margin: "0 0 16px", whiteSpace: "pre-line" }}>{p}</p>
        ))}
        <p style={{ display: "inline-block", background: "#f4f4f5", borderRadius: 6, color: "#71717a", fontSize: 10, letterSpacing: "0.3px", lineHeight: "14px", margin: 0, padding: "5px 8px" }}>
          {fill("{{rastreio}}")}
        </p>
        {d.button_text && (
          <div style={{ padding: "28px 0 20px", textAlign: "center" }}>
            <a
              href="/rastreio"
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-block", background: d.accent_color, color: "#ffffff", padding: "10px 20px", borderRadius: 8, fontWeight: 700, fontSize: 13, lineHeight: "18px", textDecoration: "none" }}
            >
              {fill(d.button_text)}
            </a>
          </div>
        )}
        {d.alt_link_text && (
          <p style={{ fontSize: 12, color: "#71717a", margin: "0 0 16px", textAlign: "center" }}>
            {fill(d.alt_link_text)} <span style={{ color: d.accent_color }}>{fill(d.button_url) || "link"}</span>
          </p>
        )}
        {d.signature && (
          <div style={{ borderTop: "1px solid #e4e4e7", paddingTop: 20, fontSize: 11, lineHeight: "16px", textAlign: "center", color: "#a1a1aa", whiteSpace: "pre-line" }}>
            {fill(d.signature)}
          </div>
        )}
      </div>
    </div>
  );
}

