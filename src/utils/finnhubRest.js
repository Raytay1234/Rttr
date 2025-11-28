export async function getQuote(symbol) {
  const token = import.meta.env.VITE_FINNHUB_API_KEY;
  try {
    const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`);
    if (!res.ok) throw new Error(`REST API error: ${res.status}`);
    const data = await res.json();
    if (!data || data.c == null) throw new Error('No data returned');
    return data;
  } catch (err) {
    console.error(`Error fetching ${symbol}:`, err);
    return { c: 0, o: 0, h: 0, l: 0, pc: 0, dp: 0, v: 0, mc: 0 }; // fallback
  }
}
