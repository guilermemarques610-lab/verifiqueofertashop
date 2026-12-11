import { type EmailSendRow } from "@/lib/order-email-engagement";

export type Template = {
  id: string;
  position: number;
  name: string;
  subject: string;
  body: string;
  delay_hours: number;
  enabled: boolean;
  product_id: string | null;
  sender_name: string;
  sender_email: string | null;
  reply_to: string | null;
  title: string;
  highlight: string;
  button_text: string;
  accent_color: string;
  button_url: string;
  alt_link_text: string;
  signature: string;
  is_default: boolean;
};

export const TEMPLATE_COLS =
  "id, position, name, subject, body, delay_hours, enabled, product_id, sender_name, sender_email, reply_to, title, highlight, button_text, accent_color, button_url, alt_link_text, signature, is_default";

export const NOVO: Omit<Template, "id" | "position"> = {
  name: "Novo modelo",
  subject: "Pedido postado",
  body: "Olá {{nome}}, Boa notícia! Seu pedido foi postado e já está a caminho.",
  delay_hours: 0,
  enabled: false,
  product_id: null,
  sender_name: "Achadinhos da Thay",
  sender_email: null,
  reply_to: null,
  title: "Pedido postado",
  highlight: "",
  button_text: "Rastrear Pedido",
  accent_color: "#ef4444",
  button_url: "",
  alt_link_text: "",
  signature: "Obrigado pela sua compra!",
  is_default: false,
};

export const EXEMPLO: Record<string, string> = {
  "{{nome}}": "João Silva",
  "{{pedido}}": "a1b2c3d4",
  "{{valor}}": "R$ 105,40",
  "{{itens}}": "Esteira elétrica x1",
  "{{rastreio}}": "TRACK-AB12-CD34",
  "{{link_rastreio}}": "https://rastreio.exemplo.com",
};
export const fill = (s: string) => Object.entries(EXEMPLO).reduce((acc, [k, v]) => acc.split(k).join(v), s ?? "");

export type SendRow = EmailSendRow & {
  id: string;
  order_id: string | null;
  recipient: string;
  is_test: boolean;
  error: string | null;
  created_at: string;
  pix_orders: { amount: number; items: unknown; customer: unknown } | null;
};

export const CAMPOS = [
  ["{{nome}}", "nome da cliente"],
  ["{{pedido}}", "número do pedido"],
  ["{{valor}}", "valor pago"],
  ["{{itens}}", "itens comprados"],
  ["{{rastreio}}", "código de rastreio"],
  ["{{link_rastreio}}", "link de acompanhamento"],
];

