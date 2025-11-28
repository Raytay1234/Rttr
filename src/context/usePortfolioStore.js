import { create } from "zustand";

export const usePortfolioStore = create((set, get) => ({
  portfolio: {},

  addAsset(symbol) {
    const p = get().portfolio;
    set({ portfolio: { ...p, [symbol]: { amount: 1 } } });
  },

  totalValue(assets) {
    let total = 0;
    for (const symbol in get().portfolio) {
      const amount = get().portfolio[symbol].amount;
      const price = assets[symbol]?.currentPrice || 0;
      total += amount * price;
    }
    return total;
  },
}));
