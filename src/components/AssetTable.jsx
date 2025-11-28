import React, { useMemo, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { useMarketStore } from "../context/useMarketStore";
import AssetRow from "./AssetRow";

export default function AssetTable({ search, sort, setSort }) {
  const assetsObj = useMarketStore((s) => s.assets);
  const assets = useMemo(() => Object.values(assetsObj), [assetsObj]);

  // Filter assets
  const filteredAssets = useMemo(() => {
    return assets.filter((a) =>
      a.symbol.toLowerCase().includes(search.toLowerCase())
    );
  }, [assets, search]);

  // Sort assets
  const sortedAssets = useMemo(() => {
    if (!sort?.field) return filteredAssets;
    const { field, direction } = sort;

    return [...filteredAssets].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];

      const baseSort =
        typeof valA === "string" ? valA.localeCompare(valB) : valB - valA;

      return direction === "asc" ? -baseSort : baseSort;
    });
  }, [filteredAssets, sort]);

  // Handle sorting click
  const handleSort = useCallback(
    (field) => {
      if (!setSort) return;
      setSort((prev) => {
        if (prev.field === field) {
          return {
            field,
            direction: prev.direction === "asc" ? "desc" : "asc",
          };
        }
        return { field, direction: "desc" };
      });
    },
    [setSort]
  );

  const renderSortIcon = (field) => {
    if (!sort || sort.field !== field)
      return <ArrowUpDown className="w-4 h-4 opacity-40" />;
    return sort.direction === "asc" ? (
      <ArrowUp className="w-4 h-4" />
    ) : (
      <ArrowDown className="w-4 h-4" />
    );
  };

  return (
    <div className="overflow-x-auto rounded-xl shadow-lg bg-gray-800/40 backdrop-blur">
      <table className="w-full table-auto border-collapse">
        <thead className="bg-gray-700/60 text-gray-300 uppercase text-xs font-semibold">
          <tr>
            {[
              { key: "symbol", label: "Symbol" },
              { key: "currentPrice", label: "Price" },
              { key: "percent", label: "% Change" },
              { key: "volume", label: "Volume" },
              { key: "marketCap", label: "Market Cap" },
            ].map((col) => (
              <th
                key={col.key}
                className="p-3 cursor-pointer select-none hover:bg-gray-600/40 transition"
                onClick={() => handleSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {renderSortIcon(col.key)}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-gray-200 text-sm">
          <AnimatePresence>
            {sortedAssets.length > 0 ? (
              sortedAssets.map((asset) => (
                <AssetRow key={asset.symbol} asset={asset} />
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-gray-400 italic"
                >
                  No matching assets found.
                </td>
              </tr>
            )}
          </AnimatePresence>
        </tbody>
      </table>

      {assets.length === 0 && (
        <div className="p-4 text-center text-gray-400">
          No market data loaded.
        </div>
      )}
    </div>
  );
}
