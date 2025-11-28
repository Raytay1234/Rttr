import { create } from "zustand";

export const useMarketStore = create((set) => ({
  assets: {}, // object keyed by symbol
  setInitialAssets: (data) => {
    const obj = Object.fromEntries(data.map((a) => [a.symbol, a]));
    set({ assets: obj });
  },
  updateAsset: (symbol, updates) =>
    set((state) => ({
      assets: {
        ...state.assets,
        [symbol]: { ...state.assets[symbol], ...updates },
      },
    })),
  batchUpdateAssets: (updates) =>
    set((state) => {
      const newAssets = { ...state.assets };
      Object.keys(updates).forEach((sym) => {
        if (newAssets[sym]) {
          newAssets[sym] = { ...newAssets[sym], ...updates[sym] };
        }
      });
      return { assets: newAssets };
    }),
}));
