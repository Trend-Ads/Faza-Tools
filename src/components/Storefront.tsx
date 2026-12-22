"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

type Item = { id: string; title: string; price: string; imageSrc: string };
type Line = Item & { quantity: number };
const Store = createContext<{
  count: number;
  add: (item: Item) => void;
  show: () => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
} | null>(null);

export function useStorefront() {
  const store = useContext(Store);
  if (!store) throw new Error("Missing Storefront provider");
  return store;
}

export function Storefront({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [search, commitSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  function setSearch(value: string) {
    commitSearch(value);
    setSearchQuery(value);
  }
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const show = () => dialog.current?.showModal();
  function add(item: Item) {
    setLines(current => current.some(line => line.id === item.id)
      ? current.map(line => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...current, { ...item, quantity: 1 }]);
    show();
  }
  function subtract(id: string) {
    setLines(current => current.map(line => line.id === id
      ? { ...line, quantity: line.quantity - 1 } : line).filter(line => line.quantity));
  }

  return (
    <Store.Provider value={{ count, add, show, search, setSearch, searchQuery, setSearchQuery }}>
      {children}
      <dialog ref={dialog} aria-labelledby="cart-title" className="m-auto max-h-[85dvh] w-[min(92vw,470px)] rounded-xl p-6 shadow-xl backdrop:bg-black/50">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <h2 id="cart-title" className="font-heading text-2xl font-bold uppercase">My cart ({count})</h2>
          <button onClick={() => dialog.current?.close()} aria-label="Close cart" className="size-9 text-xl">&times;</button>
        </div>
        {!count && <p className="py-6 text-center">Your cart is empty.</p>}
        {lines.map(line => (
          <div key={line.id} className="flex items-center gap-3 border-b border-neutral-200 py-4">
            <div className="size-14 shrink-0 bg-contain bg-center bg-no-repeat" style={{backgroundImage: 'url("' + line.imageSrc + '")'}} />
            <div className="flex-1 text-sm">{line.title}<strong className="block text-base">{line.price}</strong></div>
            <div className="flex items-center gap-1">
              <button className="size-8 rounded bg-neutral-100" aria-label={'Remove one ' + line.title} onClick={() => subtract(line.id)}>&minus;</button>
              {line.quantity}
              <button className="size-8 rounded bg-neutral-100" aria-label={'Add one ' + line.title} onClick={() => add(line)}>+</button>
            </div>
          </div>
        ))}
        <button className="mt-4 w-full rounded-md bg-[#d50019] py-3 font-bold text-white" onClick={() => dialog.current?.close()}>Continue shopping</button>
      </dialog>
    </Store.Provider>
  );
}
