import { useEffect } from "react";
import { campaignLinkSearch } from "@/lib/campaign-navigation";
import { isEditorPreview } from "@/lib/editor-preview";

const PATHS = new Set(["/loja", "/produto", "/carrinho", "/checkout", "/checkout01", "/checkout02", "/upsell", "/upsell2", "/downsell", "/obrigado", "/verificacao01", "/verificacao02", "/verificacao03", "/privacidade"]);
/** Router objects normalize raw query bytes; funnel links use document navigation to keep them exact. */
export function CampaignNavigation() {
  useEffect(() => {
    const preserve = (event: MouseEvent) => {
      if (isEditorPreview() || !window.location.search || !(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download")) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || !PATHS.has(destination.pathname)) return;
      destination.search = campaignLinkSearch(window.location.search, destination.search);
      anchor.href = destination.href;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target === "_blank") return;
      event.preventDefault();
      event.stopPropagation();
      window.location.assign(destination.href);
    };
    document.addEventListener("click", preserve, true);
    return () => document.removeEventListener("click", preserve, true);
  }, []);
  return null;
}