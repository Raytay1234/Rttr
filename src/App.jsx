import React, { useEffect, useState, useRef, memo } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import AssetTable from "./components/AssetTable";
import PortfolioPanel from "./components/PortfolioPanel";
import { useMarketStore } from "./context/useMarketStore";
import { getQuote } from "./utils/finnhubRest";
import { createFinnhubSocket } from "./utils/finnhubSocket";

const symbols = ["AAPL", "TSLA", "MSFT", "GOOGL", "AMZN", "BTC-USD", "ETH-USD"];
const MemoizedAssetTable = memo(AssetTable);

export default function App() {
  const setInitialAssets = useMarketStore((s) => s.setInitialAssets);
  const batchUpdateAssets = useMarketStore((s) => s.batchUpdateAssets);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ field: "marketCap", direction: "desc" });
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(null); // null = reconnecting, true = connected, false = offline

  const socketRef = useRef(null);
  const closeHandlerRef = useRef(null);

  // --- Load initial market data ---
  useEffect(() => {
    let mounted = true;

    async function loadData() {
      try {
        const data = await Promise.all(
          symbols.map(async (symbol) => {
            try {
              const q = await getQuote(symbol);
              return {
                symbol,
                currentPrice: q?.c || 0,
                open: q?.o || 0,
                high: q?.h || 0,
                low: q?.l || 0,
                previousClose: q?.pc || 0,
                percent: q?.dp || 0,
                volume: q?.v || 0,
                marketCap: q?.mc || 0,
                lastUpdate: Date.now(),
              };
            } catch {
              return {
                symbol,
                currentPrice: 0,
                open: 0,
                high: 0,
                low: 0,
                previousClose: 0,
                percent: 0,
                volume: 0,
                marketCap: 0,
                lastUpdate: Date.now(),
              };
            }
          })
        );

        if (mounted) {
          setInitialAssets(data);
          setLoading(false);
        }
      } catch (err) {
        console.error("Failed to load initial data:", err);
      }
    }

    loadData();
    return () => (mounted = false);
  }, [setInitialAssets]);

  // --- WebSocket with auto-reconnect ---
  function startSocket() {
    const { socket, subscribe, unsubscribe } = createFinnhubSocket((trades) => {
      if (!trades) return;
      const updates = {};
      trades.forEach((t) => {
        updates[t.s] = { currentPrice: t.p, lastUpdate: Date.now() };
      });
      batchUpdateAssets(updates);
    });

    socket.addEventListener("open", () => setConnected(true));
    socket.addEventListener("error", () => setConnected(false));

    const handleClose = () => {
      setConnected(null); // reconnecting
      console.warn("WebSocket closed, reconnecting in 3s...");
      setTimeout(startSocket, 3000);
    };

    closeHandlerRef.current = handleClose;
    socket.addEventListener("close", handleClose);

    socketRef.current = { socket, unsubscribe };
    subscribe(symbols);

    return { socket, unsubscribe };
  }

  // --- Start WebSocket on mount ---
  useEffect(() => {
    const { socket, unsubscribe } = startSocket();

    return () => {
      unsubscribe(symbols);
      if (closeHandlerRef.current) socket.removeEventListener("close", closeHandlerRef.current);
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header connected={connected} />
      <div className="px-4 pb-6">
        <FilterBar
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />
      </div>
      <div className="grid grid-cols-4 gap-4 px-4 pb-6">
        <div className="col-span-3 bg-gray-800 rounded-xl p-4 shadow">
          {loading ? (
            <div className="text-center py-10">Loading market data...</div>
          ) : (
            <MemoizedAssetTable
              search={search}
              sort={sort}
              setSort={setSort} // pass setter for header clicks
            />
          )}
        </div>
        <div className="col-span-1">
          <PortfolioPanel />
        </div>
      </div>
    </div>
  );
}
