import { skipHydrate } from "pinia";

export const useFavoriteStore = defineStore("favorite-products", () => {
  const favorites = useLocalStorage<number[]>("favorite-products", [], {
    initOnMounted: true,
  });
  const favoriteSet = computed(() => new Set(favorites.value.map(Number)));

  function isFavorite(productId: number) {
    return favoriteSet.value.has(productId);
  }
  function toggleFavorite(productId: number) {
    if (!productId) return;
    const next = new Set(favoriteSet.value);
    if (next.has(productId)) {
      next.delete(productId);
    } else {
      next.add(productId);
    }
    favorites.value = Array.from(next);
  }

  return {
    favoriteProducts: skipHydrate(favorites),
    toggleFavorite,
    isFavorite,
  };
});
