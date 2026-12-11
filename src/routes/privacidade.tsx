import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { readChoice, saveChoices } from "@/lib/consent";
import { withdrawVantraPermission } from "@/lib/vantra-privacy.functions";
import { readTrackingRecoveryOrders } from "@/lib/last-order";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Privacidade — Achadinhos da Thay" },
    { name: "description", content: "Uso dos dados de pedidos e escolhas de medição de anúncios da Achadinhos da Thay." },
    { property: "og:title", content: "Privacidade — Achadinhos da Thay" },
    { property: "og:description", content: "Dados dos pedidos, publicidade e suas escolhas de privacidade." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const choose = async (granted: boolean) => {
    setSaving(true);
    saveChoices({ advertising: granted ? "granted" : "denied" });
    try {
      if (!granted || readChoice("advertising") === "denied") {
        const orders = readTrackingRecoveryOrders().flatMap(order => order.trackingToken ? [{ id: order.id, trackingToken: order.trackingToken }] : []);
        if (orders.length) await withdrawVantraPermission({ data: orders.slice(-40) });
        setMessage("Publicidade desativada. Pedidos e pagamentos continuam funcionando normalmente.");
        // Drop any third-party listeners from the previous permitted page.
        if (document.getElementById("vantra-funnel-tracker")) window.location.reload();
      } else setMessage("Sua escolha foi salva. Ela vale para novos eventos, sem reenviar os que foram bloqueados.");
    } catch {
      setMessage("A publicidade foi bloqueada neste navegador, mas não conseguimos atualizar pedidos anteriores. Tente novamente.");
    } finally { setSaving(false); }
  };
  return <main className="mx-auto max-w-2xl px-5 py-10 text-foreground">
    <Link to="/loja" className="text-sm text-muted-foreground underline">Voltar à loja</Link>
    <h1 className="mt-6 text-2xl font-bold">Privacidade</h1>
    <h2 className="mt-8 text-lg font-semibold">Pedidos e entregas</h2>
    <p className="mt-3 leading-relaxed">Nome, CPF/CNPJ, contato e endereço são usados para processar pagamentos, entregar produtos e fornecer acompanhamento. Os dados necessários ao pagamento são enviados à plataforma de pagamento selecionada pela loja.</p>
    <h2 className="mt-8 text-lg font-semibold">Medição de anúncios</h2>
    <p className="mt-3 leading-relaxed">A Vantra relaciona visitas e anúncios aos pagamentos, usando parâmetros de campanha, identificadores de clique, identificador do pagamento, produtos, valores e situação da compra. Ela pode compartilhar esses eventos com o TikTok para medir e otimizar anúncios. Esse rastreamento pode usar armazenamento no navegador.</p>
    <p className="mt-3 leading-relaxed">Ao permitir publicidade abaixo, você também autoriza o uso do e-mail e telefone da compra para relacionar resultados dos anúncios. Sem essa autorização explícita, não enviamos esses contatos à Vantra. Nas regiões que exigem consentimento, o rastreamento fica bloqueado sem autorização; localização desconhecida também bloqueia. A recusa e o sinal de privacidade do navegador têm prioridade.</p>
    <p className="mt-3 leading-relaxed">Você pode mudar sua escolha aqui. A retirada bloqueia novos eventos e reenvios pendentes dos pedidos acessíveis neste navegador; não apaga o que já foi recebido pelas plataformas. A loja mantém a escolha e sua data para aplicar sua preferência, sem interferir no pagamento.</p>
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Button variant="outline" disabled={saving} onClick={() => choose(false)}>Recusar publicidade</Button>
      <Button variant="outline" disabled={saving} onClick={() => choose(true)}>Permitir publicidade</Button>
    </div>
    {message && <p role="status" className="mt-4 text-sm text-muted-foreground">{message}</p>}
  </main>;
}