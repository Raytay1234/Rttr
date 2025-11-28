// src/components/FilterBar.jsx
import React from "react";
import { Search, Filter, X, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

export default function FilterBar({ search, setSearch, sort, setSort }) {
  const handleSortChange = (field) => {
    setSort((prev) => ({
      field,
      direction: prev.field === field ? (prev.direction === "asc" ? "desc" : "asc") : "desc",
    }));
  };

  const clearSearch = () => setSearch("");

  const SortIcon = sort.direction === "asc" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />;

  return (
    <div className="w-full bg-gray-900/80 backdrop-blur-xl p-4 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-lg border border-gray-800">
      {/* Search */}
      <div className="relative flex items-center w-full md:w-1/2">
        <Search className="absolute left-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search assets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-800 focus:bg-gray-700 text-gray-100 pl-12 pr-10 py-2 rounded-xl outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 placeholder-gray-500 shadow-inner"
        />
        {search.length > 0 && (
          <button onClick={clearSearch} className="absolute right-3 text-gray-400 hover:text-white transition">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Sorting */}
      <div className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-xl transition shadow-inner">
        <Filter className="text-gray-400" />
        <select
          value={sort.field}
          onChange={(e) => handleSortChange(e.target.value)}
          className="bg-transparent text-gray-100 outline-none cursor-pointer pl-1"
        >
          <option value="marketCap">Market Cap</option>
          <option value="currentPrice">Price</option>
          <option value="volume">Volume</option>
          <option value="percent">% Change</option>
          <option value="symbol">Symbol</option>
        </select>
        <button
          onClick={() => handleSortChange(sort.field)}
          className="p-2 rounded-lg hover:bg-gray-600 transition text-gray-300"
          title={`Sort: ${sort.direction === "asc" ? "Ascending" : "Descending"}`}
        >
          {SortIcon}
        </button>
      </div>
    </div>
  );
}
