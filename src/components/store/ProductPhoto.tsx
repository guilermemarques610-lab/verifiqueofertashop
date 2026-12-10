import { ImageOff } from 'lucide-react';
export function ProductPhoto({ title, compact = false }: { title: string; compact?: boolean }) {
  return <div role="img" aria-label={`Foto indisponível: ${title}`} className={`flex shrink-0 flex-col items-center justify-center gap-2 bg-muted text-muted-foreground ${compact ? 'h-24 w-24 rounded-md' : 'aspect-square w-full'}`}><ImageOff className={compact ? 'h-5 w-5' : 'h-9 w-9'} /><span className="text-center text-[11px]">Foto indisponível</span></div>;
}
