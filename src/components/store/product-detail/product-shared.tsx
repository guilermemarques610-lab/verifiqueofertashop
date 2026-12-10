import { useEffect,   useState } from "react";
import { Link,  } from "@tanstack/react-router";
import {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  ShoppingCart,
  Star,
  
  
  Ticket,
  
  
  
  
  
} from "lucide-react";
import { currency,     type StoreProduct } from "@/data/products";





import ticketImg from "@/assets/ticket.png";

import { OfficialTags } from "../OfficialTags";

import {  nextProductSearch } from "@/lib/product-navigation";
import { Button } from "@/components/ui/button";




export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className ?? ""}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < Math.round(value) ? "fill-star text-star" : "text-muted-foreground/30"}`}
        />
      ))}
    </span>
  );
}

export function TicketIcon({ className }: { className?: string }) {
  return <img src={ticketImg} alt="" aria-hidden className={`object-contain ${className ?? ""}`} />;
}

export function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return `00:${mm}:${ss}`;
}

export function descriptionImage(line: string) {
  const match = line.match(/^!\[([^\]]*)\]\((\S+)\)$/);
  return match ? { alt: match[1] ?? "", src: match[2]! } : null;
}

export function variationLabel(v: { name: string; group?: string }) {
  return v.group && v.name.startsWith(`${v.group}: `) ? v.name.slice(v.group.length + 2) : v.name;
}

export function RecommendationCard({ item, currentProductId, onChoose }: { item: StoreProduct; currentProductId: string; onChoose: () => void }) {
  return (
    <article className="overflow-hidden rounded-lg border border-border">
      <Link to="/produto" search={(prev) => nextProductSearch(prev, currentProductId, item.id)} className="block aspect-square overflow-hidden bg-muted/60 p-2">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-contain"
        />
      </Link>
      <div className="p-2">
        <div className="flex gap-1">
          <OfficialTags />
        </div>
        <Link to="/produto" search={(prev) => nextProductSearch(prev, currentProductId, item.id)} className="mt-1 line-clamp-2 text-[12px] font-semibold leading-snug">{item.title}</Link>
        {item.offLabel && <span className="mt-1 inline-flex items-center gap-1 rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand">
          <Ticket className="h-2.5 w-2.5" />
          {item.offLabel}
        </span>}
        <p className="mt-1">
          <span className="rounded bg-mint px-1.5 py-0.5 text-[10px] font-bold text-mint-foreground">
            Frete grátis
          </span>
        </p>
        {item.soldLabel && <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
          <Star className="h-2.5 w-2.5 fill-star text-star" />
          {item.soldLabel}
        </p>}
        <div className="mt-1 flex items-end justify-between">
          <div>
            <p className="text-[15px] font-extrabold text-brand">{currency(item.price)}</p>
            {item.originalPrice > item.price && <p className="text-[10px] text-muted-foreground line-through">
              {currency(item.originalPrice)}
            </p>}
          </div>
          <Button variant="ghost" size="icon"
            aria-label={`Escolher opções de ${item.title}`}
            className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-brand"
            onClick={onChoose}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
