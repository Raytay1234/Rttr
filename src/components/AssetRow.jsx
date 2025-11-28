// src/components/AssetRow.jsx
import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";

export default function AssetRow({ asset }) {
    const { symbol, currentPrice, percent, volume, marketCap } = asset; // removed lastUpdate
    const [flash, setFlash] = useState(null);
    const [prevPrice, setPrevPrice] = useState(currentPrice);

    useEffect(() => {
        if (prevPrice === currentPrice) return;

        // Defer setState to avoid synchronous update warning
        const raf = requestAnimationFrame(() => {
            if (currentPrice > prevPrice) {
                setFlash("up");
            } else if (currentPrice < prevPrice) {
                setFlash("down");
            }
            setPrevPrice(currentPrice);
        });

        const timer = setTimeout(() => setFlash(null), 500); // flash duration

        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(raf);
        };
    }, [currentPrice, prevPrice]);

    const flashClass =
        flash === "up"
            ? "bg-green-400/20"
            : flash === "down"
                ? "bg-red-400/20"
                : "hover:bg-gray-700/30";

    return (
        <Motion.tr
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            layout
            className={`border-b border-gray-700 transition ${flashClass}`}
        >
            <td className="p-3 font-mono">{symbol}</td>
            <td className="p-3">{currentPrice.toFixed(2)}</td>
            <td className={`p-3 ${percent >= 0 ? "text-green-400" : "text-red-400"}`}>
                {percent.toFixed(2)}%
            </td>
            <td className="p-3">{volume.toLocaleString()}</td>
            <td className="p-3">{marketCap.toLocaleString()}</td>
        </Motion.tr>
    );
}
