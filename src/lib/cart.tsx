import { createContext, useContext, useState, type ReactNode } from 'react';
import { findProduct } from './catalog';
export interface CartEntry { id: string; quantity: number; option: string }
interface CartState { items: CartEntry[]; add: (id: string, option: string) => void; update: (id: string, quantity: number) => void; remove: (id: string) => void; clear: () => void }
const CartContext = createContext<CartState | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const add = (id: string, option: string) => {
    if (!findProduct(id)) return;
    setItems(previous => {
      const existing = previous.find(item => item.id === id);
      return existing ? previous.map(item => item.id === id ? { ...item, quantity: Math.min(item.quantity + 1, 99) } : item) : [...previous, { id, quantity: 1, option }];
    });
  };
  const update = (id: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    setItems(previous => previous.map(item => item.id === id ? { ...item, quantity } : item));
  };
  const remove = (id: string) => setItems(previous => previous.filter(item => item.id !== id));
  const clear = () => setItems([]);
  return <CartContext.Provider value={{ items, add, update, remove, clear }}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('Carrinho indisponível.'); return context; }
