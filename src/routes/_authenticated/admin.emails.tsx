import { z } from "zod";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { currency } from "@/data/products";
import { Eye, EyeOff, Mail, MousePointerClick, Plus, RotateCcw, Send } from "lucide-react";
import { EMAIL_STATUS_LABEL, emailEngagement } from "@/lib/order-email-engagement";
import { summarizeOrderItems } from "@/lib/order-item-summary";
import { EmailDomainPanel, type FailedSend } from "@/components/admin/EmailDomainPanel";
import { resendOrderEmail, testActiveOrderEmail } from "@/lib/order-email.functions";
import { Button } from "@/components/ui/button";
import { TrackingPlatformPanel } from "@/components/admin/TrackingPlatformPanel";

export const Route = createFileRoute("/_authenticated/admin/emails")({
  head: () => ({ meta: [
    { title: "E-mails e rastreio | Achadinhos da Thay" },
    { name: "description", content: "Mensagens automáticas, fila de envios e rastreio dos pedidos da loja." },
    { property: "og:title", content: "E-mails e rastreio | Achadinhos da Thay" },
    { property: "og:description", content: "Gerencie mensagens automáticas e rastreio dos pedidos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminEmails,
});

import { type Template, TEMPLATE_COLS, NOVO, type SendRow, CAMPOS } from "@/components/admin/email-templates-shared";
import { TemplateEditor } from "@/components/admin/EmailTemplateEditor";

function AdminEmails() {
  const qc = useQueryClient();
  const [aviso, setAviso] = useState<string | null>(null);
  const [manualRecipient, setManualRecipient] = useState<string | null>(null);

  const accountEmail = useQuery({
    queryKey: ["admin", "account-email"],
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user?.email ?? "";
    },
  });

  const templates = useQuery({
    queryKey: ["admin", "templates"],
    queryFn: async (): Promise<Template[]> => {
      const { data, error } = await supabase
        .from("email_templates")
        .select(TEMPLATE_COLS)
        .order("position", { ascending: true });
      if (error) throw error;
      return (data ?? []);
    },
  });

  const sends = useQuery({
    queryKey: ["admin", "email-sends"],
    refetchInterval: 15_000,
    queryFn: async (): Promise<SendRow[]> => {
      const { data, error } = await supabase
        .from("order_email_sends")
        .select("id, order_id, recipient, is_test, status, error, tracking_enabled, created_at, open_count, first_opened_at, last_opened_at, click_count, first_clicked_at, pix_orders(amount, items, customer)")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return (data ?? []);
    },
  });

  const [aba, setAba] = useState<"plataformas" | "modelos" | "historico" | "dominio">("plataformas");
  const [selId, setSelId] = useState<string | null>(null);
  const lista = templates.data ?? [];
  const selecionado = lista.find((t) => t.id === selId) ?? lista[0] ?? null;

  const salvarTemplate = useMutation({
    mutationFn: async (t: Template) => {
      const { id, position: _p, ...rest } = t;

      if (rest.is_default) {
        await supabase.from("email_templates").update({ is_default: false }).neq("id", id);
      }
      const { error } = await supabase.from("email_templates").update(rest).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      setAviso("Modelo salvo.");
      void qc.invalidateQueries({ queryKey: ["admin", "templates"] });
    },
    onError: (e: Error) => setAviso(e.message),
  });

  const criarTemplate = useMutation({
    mutationFn: async () => {
      const position = lista.reduce((m, t) => Math.max(m, t.position), 0) + 1;
      const { data, error } = await supabase
        .from("email_templates")
        .insert({ ...NOVO, position })
        .select("id")
        .single();
      if (error) throw error;
      return data.id;
    },
    onSuccess: (id) => {
      setSelId(id);
      void qc.invalidateQueries({ queryKey: ["admin", "templates"] });
    },
    onError: (e: Error) => setAviso(e.message),
  });

  const excluirTemplate = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("email_templates").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      setSelId(null);
      setAviso("Modelo excluído.");
      void qc.invalidateQueries({ queryKey: ["admin", "templates"] });
    },
    onError: (e: Error) => setAviso(e.message),
  });

  const sendTest = useServerFn(testActiveOrderEmail);
  const testEmail = useMutation({
    mutationFn: (input: { templateId: string; recipient: string }) => sendTest({
      data: { ...input, eventId: crypto.randomUUID() },
    }),
    onSuccess: result => {
      setAviso(result.sent ? "E-mail de teste aceito para envio ao endereço da sua conta." : "Este destinatário está bloqueado para e-mails; o envio foi respeitado.");
      void qc.invalidateQueries({ queryKey: ["admin", "email-sends"] });
    },
    onError: (error: Error) => setAviso(error.message),
  });

  const resend = useServerFn(resendOrderEmail);
  const resendEmail = useMutation({
    mutationFn: (input: { orderId: string; eventId: string }) => resend({ data: input }),
    onSuccess: result => {
      const messages: Record<string, string> = {
        recipient_suppressed: "Não reenviado: este endereço está bloqueado para e-mails.",
        payment_not_verified: "Não reenviado: o pagamento deste pedido ainda não está confirmado.",
        missing_email: "Não reenviado: este pedido não tem e-mail cadastrado.",
        no_active_immediate_model: "Não reenviado: ative um modelo imediato para este produto.",
      };
      setAviso(result.sent ? "E-mail reenviado para o comprador." : messages[result.reason ?? ""] ?? "O e-mail não foi reenviado.");
    },
    onError: (error: Error) => setAviso(`Não foi possível reenviar: ${error.message}`),
    onSettled: () => void qc.invalidateQueries({ queryKey: ["admin", "email-sends"] }),
  });

  const failedSends: FailedSend[] = (sends.data ?? [])
    .filter(row => !row.is_test && row.status === "erro" && row.order_id)
    .map(row => {
      const customer = asRecord(row.pix_orders?.customer);
      return {
        orderId: row.order_id!,
        nome: typeof customer["nome"] === "string" ? customer["nome"] : "",
        recipient: row.recipient,
      };
    });

  return (
    <div className="space-y-8">
      <section>
        <p className="text-[11px] font-bold uppercase text-brand">Relacionamento pós-venda</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">E-mails e rastreio</h1>
        <p className="mt-1 max-w-2xl text-[13px] text-muted-foreground">Organize mensagens automáticas, acompanhe a fila e atualize cada pedido.</p>
      </section>
      {aviso && (
        <p className="rounded-xl border border-brand bg-brand/5 p-3 text-[13px]">{aviso}</p>
      )}

      <div className="inline-flex flex-wrap gap-1 rounded-xl bg-muted p-1">
        {([
          ["plataformas", "Plataformas"],
          ["modelos", "Modelos & preview"],
          ["historico", `Histórico (${(sends.data ?? []).length})`],
          ["dominio", "Domínio de envio"],
        ] as const).map(([k, l]) => (
          <Button
            key={k}
            type="button"
            variant="ghost"
            onClick={() => setAba(k)}
            className={`rounded-lg px-3 py-1.5 text-[12px] font-bold ${aba === k ? "bg-background shadow-sm" : "text-muted-foreground"}`}
          >
            {l}
          </Button>
        ))}
      </div>

      {aba === "plataformas" && <TrackingPlatformPanel />}

      {aba === "modelos" && (
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" disabled={!selecionado?.enabled || !accountEmail.data || testEmail.isPending}
            onClick={() => { if (selecionado && accountEmail.data) testEmail.mutate({ templateId: selecionado.id, recipient: accountEmail.data }); }}><Send className="size-3.5" />{testEmail.isPending ? "Enviando teste…" : "Enviar teste do modelo"}</Button>
          <button
            type="button"
            onClick={() => criarTemplate.mutate()}
            disabled={criarTemplate.isPending}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-[12px] font-bold disabled:opacity-60"
          >
            <Plus className="size-3.5" /> Novo modelo
          </button>
          {lista.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelId(t.id)}
              className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold ${selecionado?.id === t.id ? "bg-brand text-brand-foreground" : "border border-border"}`}
            >
              <Mail className="mr-1 inline size-3" />
              {t.name}
              {!t.enabled && " (inativo)"}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-muted-foreground">
          Cada modelo sai depois do tempo definido, contando da confirmação do pagamento. Campos:{" "}
          {CAMPOS.map(([tag, desc]) => `${tag} = ${desc}`).join(" · ")}
        </p>
        {selecionado ? (
          <TemplateEditor
            key={selecionado.id}
            template={selecionado}
            onSave={(next) => salvarTemplate.mutate(next)}
            onDelete={() => {
              if (confirm("Excluir este modelo?")) excluirTemplate.mutate(selecionado.id);
            }}
            saving={salvarTemplate.isPending}
            testRecipient={manualRecipient ?? accountEmail.data ?? ""}
            onTestRecipientChange={setManualRecipient}
            onManualTest={() => {
              const recipient = (manualRecipient ?? accountEmail.data ?? "").trim();
              if (selecionado && recipient) testEmail.mutate({ templateId: selecionado.id, recipient });
            }}
            manualTesting={testEmail.isPending}
          />
        ) : (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-[13px] text-muted-foreground">
            Nenhum modelo ainda. Clique em “Novo modelo”.
          </p>
        )}
      </section>
      )}

      {aba === "historico" && (
        <EmailHistory
          rows={sends.data ?? []}
          loading={sends.isLoading}
          resendingOrderId={resendEmail.isPending ? resendEmail.variables?.orderId ?? null : null}
          onResend={orderId => resendEmail.mutate({ orderId, eventId: crypto.randomUUID() })}
        />
      )}

      {aba === "dominio" && (
        <EmailDomainPanel
          failedSends={failedSends}
          resendingOrderId={resendEmail.isPending ? resendEmail.variables?.orderId ?? null : null}
          onResend={orderId => resendEmail.mutate({ orderId, eventId: crypto.randomUUID() })}
          onOpenHistory={() => setAba("historico")}
        />
      )}
    </div>
  );
}

const SP_DATE = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const fmtDate = (iso: string | null) => (iso ? SP_DATE.format(new Date(iso)) : "");
const asRecord = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (z.record(z.string(),z.unknown()).parse(v)) : {});

const STATUS_TONE: Record<string, string> = {
  enviado: "bg-success/15 text-success",
  enviando: "bg-muted text-muted-foreground",
  bloqueado: "bg-muted text-foreground",
  erro: "bg-destructive/10 text-destructive",
  voltou: "bg-destructive/10 text-destructive",
  reclamou: "bg-destructive/10 text-destructive",
};

function EmailHistory({ rows, loading, resendingOrderId, onResend }: {
  rows: SendRow[];
  loading: boolean;
  resendingOrderId: string | null;
  onResend: (orderId: string) => void;
}) {
  return (
    <section className="space-y-2">
      <div className="overflow-x-auto rounded-xl border border-border bg-background">
        <table className="w-full min-w-[940px] text-left text-[12px]">
          <thead className="bg-muted/60 text-[12px] font-bold text-foreground">
            <tr>
              <th className="px-3 py-3">Data</th>
              <th className="px-3 py-3">Comprador</th>
              <th className="px-3 py-3">Produto</th>
              <th className="px-3 py-3">Venda</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Erro</th>
              <th className="px-3 py-3">Aberturas</th>
              <th className="px-3 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-center text-[13px] text-muted-foreground">
                  {loading ? "Carregando…" : "Nenhum envio registrado ainda."}
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const order = row.pix_orders;
              const customer = asRecord(order?.customer);
              const nome = typeof customer["nome"] === "string" ? customer["nome"] : "";
              return (
                <tr key={row.id} className="border-t border-border align-top" data-email-send>
                  <td className="whitespace-nowrap px-3 py-3 tabular-nums">{fmtDate(row.created_at)}</td>
                  <td className="px-3 py-3">
                    <span className="block font-semibold">{row.is_test ? "Teste do modelo" : nome || "—"}</span>
                    <span className="block text-[11px] text-muted-foreground">{row.recipient}</span>
                  </td>
                  <td className="max-w-[200px] px-3 py-3">{row.is_test ? "—" : summarizeOrderItems(order?.items) || "—"}</td>
                  <td className="whitespace-nowrap px-3 py-3 tabular-nums">{order ? currency((order.amount || 0)) : "—"}</td>
                  <td className="px-3 py-3">
                    <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_TONE[row.status] ?? "bg-muted"}`}>
                      {EMAIL_STATUS_LABEL[row.status] ?? row.status}
                    </span>
                  </td>
                  <td className="max-w-[220px] px-3 py-3 text-[11px] text-muted-foreground">{row.error || "—"}</td>
                  <td className="whitespace-nowrap px-3 py-3"><Abertura row={row} /></td>
                  <td className="px-3 py-3">
                    {!row.is_test && row.order_id ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 whitespace-nowrap px-2.5 text-[11px]"
                        disabled={resendingOrderId !== null}
                        aria-label={`Reenviar e-mail para ${nome || row.recipient}`}
                        onClick={() => onResend(row.order_id!)}
                      >
                        <RotateCcw className="size-3.5" />
                        {resendingOrderId === row.order_id ? "Reenviando…" : "Reenviar"}
                      </Button>
                    ) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-muted-foreground">
        O olho fica verde quando a pessoa abre o e-mail ou toca em “Acompanhar meu pedido”. Se o e-mail dela bloquear imagens, a abertura só aparece quando ela tocar no botão.
      </p>
    </section>
  );
}

function Abertura({ row }: { row: SendRow }) {
  const e = emailEngagement(row);
  if (e.kind === "nao_enviado") return <span className="text-muted-foreground">—</span>;
  if (e.kind === "sem_dados")
    return (
      <span className="inline-flex items-center gap-1.5 text-muted-foreground" title="Enviado antes da contagem de aberturas começar">
        <EyeOff aria-hidden className="size-4" /> Sem dados
      </span>
    );
  if (e.kind === "nao_viu")
    return (
      <span className="inline-flex items-center gap-1.5 text-muted-foreground" data-aberto="nao">
        <EyeOff aria-hidden className="size-4" /> Não viu
      </span>
    );
  return (
    <span className="block" data-aberto="sim">
      <span className="inline-flex items-center gap-1.5 font-bold text-success">
        <Eye aria-hidden className="size-4" /> Viu{e.opens > 1 ? ` · ${e.opens}x` : ""}
      </span>
      {e.lastAt && <span className="block text-[11px] text-muted-foreground">{fmtDate(e.lastAt)}</span>}
      {e.clicked && (
        <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          <MousePointerClick aria-hidden className="size-3" /> Abriu o rastreio
        </span>
      )}
    </span>
  );
}

