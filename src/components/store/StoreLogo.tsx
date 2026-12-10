import logoAsset from "@/assets/achadinhos-da-thay-logo.png.asset.json";
import { previewLogo, useEditorPreviewVersion } from "@/lib/editor-preview";

export function StoreLogo({ className = "h-14 w-14" }: { className?: string }) {
  useEditorPreviewVersion();
  return (
    <img src={previewLogo() ?? logoAsset.url} alt="Logo Achadinhos da Thay" width={256} height={256} decoding="async"
      data-editor-field="store-logoUrl" data-editor-label="logotipo"
      className={`shrink-0 rounded-full object-contain ${className}`} />
  );
}
