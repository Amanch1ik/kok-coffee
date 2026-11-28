"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { menu, type MenuItem } from "./menu";

type Line = { id: string; qty: number };
type CartCtx = {
  lines: (Line & { item: MenuItem })[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "kok-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      // hydration-safe: корзина живёт в localStorage
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s) setRaw(JSON.parse(s));
    } catch {}
     
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {}
  }, [raw, ready]);

  const value = useMemo<CartCtx>(() => {
    const lines = raw
      .map((l) => ({ ...l, item: menu.find((m) => m.id === l.id)! }))
      .filter((l) => l.item);
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
      open,
      setOpen,
      add: (id) =>
        setRaw((r) => (r.some((l) => l.id === id) ? r.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...r, { id, qty: 1 }])),
      dec: (id) => setRaw((r) => r.flatMap((l) => (l.id !== id ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []))),
      remove: (id) => setRaw((r) => r.filter((l) => l.id !== id)),
      clear: () => setRaw([]),
    };
  }, [raw, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside provider");
  return c;
};
