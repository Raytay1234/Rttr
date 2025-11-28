// src/utils/finnhubSocket.js
export function createFinnhubSocket(onMessage) {
  const token = import.meta.env.VITE_FINNHUB_API_KEY;

  if (!token) {
    console.error("Finnhub API key is missing!");
    return {};
  }

  const socket = new WebSocket(`wss://ws.finnhub.io?token=${token}`);

  const subscribe = (symbols) => {
    symbols.forEach((s) => safeSend(socket, { type: "subscribe", symbol: s }));
  };

  const unsubscribe = (symbols) => {
    symbols.forEach((s) => safeSend(socket, { type: "unsubscribe", symbol: s }));
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.type === "trade" && onMessage) onMessage(data.data);
    } catch (err) {
      console.error("WebSocket message error:", err);
    }
  };

  socket.onerror = (err) => console.error("WebSocket error:", err);
  socket.onclose = () => console.log("WebSocket closed ❌");

  // Helper to safely send messages (waits until socket is open)
  function safeSend(socket, msg) {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(msg));
    } else {
      socket.addEventListener(
        "open",
        () => socket.send(JSON.stringify(msg)),
        { once: true }
      );
    }
  }

  return { socket, subscribe, unsubscribe };
}
