// src/components/Header.jsx
import React, { useState, useEffect } from "react";

export default function Header({ connected, lastUpdate }) {
  const [timeAgo, setTimeAgo] = useState("");

  // Update timeAgo every second
  useEffect(() => {
    if (!lastUpdate) return;

    const updateTimeAgo = () => {
      const seconds = Math.floor((Date.now() - lastUpdate) / 1000);
      if (seconds < 60) setTimeAgo(`${seconds}s ago`);
      else if (seconds < 3600) setTimeAgo(`${Math.floor(seconds / 60)}m ago`);
      else setTimeAgo(`${Math.floor(seconds / 3600)}h ago`);
    };

    // Set initial value once without causing cascading render
    updateTimeAgo();

    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);


  let statusColor, statusText;

  if (connected === true) {
    statusColor = "bg-green-400";
    statusText = "Connected to Finnhub Live Feed";
  } else if (connected === false) {
    statusColor = "bg-red-400";
    statusText = "Offline";
  } else if (connected === null) {
    statusColor = "bg-yellow-400 animate-pulse";
    statusText = "Reconnecting...";
  } else {
    statusColor = "bg-gray-400";
    statusText = "Unknown";
  }

  return (
    <header className="p-6 bg-linear-to-r from-gray-800 via-gray-900 to-gray-800 flex flex-col md:flex-row justify-between items-center shadow-lg rounded-b-2xl gap-4 md:gap-0">
      <h1 className="text-2xl font-extrabold text-white tracking-tight">
        Real-Time Trading Dashboard
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-3 bg-gray-700 px-4 py-2 rounded-lg shadow-inner">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${statusColor}`}></span>
          <p className="text-sm text-gray-300 font-medium">{statusText}</p>
        </div>
        {lastUpdate && (
          <p className="text-xs text-gray-400 md:ml-4">Last update: {timeAgo}</p>
        )}
      </div>
    </header>
  );
}
