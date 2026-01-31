import { create } from "zustand";
import { persist } from "zustand/middleware";

type Item = {
  id: string;
  name: string;
  amount: number;
  unit: string;
};

type Store = {
  grocery: Item[];
  add: (items: Omit<Item, "id">[]) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      grocery: [],
      add: (items) =>
        set((state) => ({
          grocery: [
            ...state.grocery,
            ...items.map((i) => ({ ...i, id: crypto.randomUUID() }))
          ]
        })),
      remove: (id) =>
        set((state) => ({
          grocery: state.grocery.filter((i) => i.id !== id)
        })),
      clear: () => set({ grocery: [] })
    }),
    { name: "recipe-store" }
  )
);
