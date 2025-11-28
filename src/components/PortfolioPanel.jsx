// src/components/PortfolioPanel.jsx
import { useMarketStore } from "../context/useMarketStore";
import { usePortfolioStore } from "../context/usePortfolioStore";

export default function PortfolioPanel() {
  const assets = useMarketStore((s) => s.assets);
  const totalValue = usePortfolioStore((s) => s.totalValue(assets)) || 0;

  return (
    <div className="bg-linear-to-br from-gray-700 via-gray-800 to-gray-900 p-6 rounded-2xl shadow-xl sticky top-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white tracking-wide">Portfolio</h2>
        <span className="text-sm text-gray-400">💰</span>
      </div>

      <p className="mt-6 text-3xl font-extrabold text-green-400 drop-shadow-lg">
        ${totalValue.toLocaleString()}
      </p>

      <p className="mt-4 text-gray-300 text-sm">
        Total value of all your assets. Updates live with market prices.
      </p>

      <button className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-200">
        View Details
      </button>
    </div>
  );
}
