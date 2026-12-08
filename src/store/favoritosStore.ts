import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritosStore {
  favoritos: string[];
  alternarFavorito: (id: string) => void;
}

export const useFavoritosStore = create<FavoritosStore>()(
  persist(
    (set) => ({
      favoritos: [],

      alternarFavorito: (id) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((favorito) => favorito !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: 'favoritos-pulso-abierto',
    }
  )
);
