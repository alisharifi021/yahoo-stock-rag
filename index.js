const { writeFileSync } = require("node:fs");

const YahooFinance = require("yahoo-finance2").default;
const yahooFinance = new YahooFinance();

const symbol = process.argv[2] ?? "AAPL";
const startDate = process.argv[3] ?? "2026-11-02";
const endDate = process.argv[4] ?? "2026-11-07";

async function showPrices() {
  const result = await yahooFinance.chart(symbol, {
    period1: startDate,
    period2: endDate,
    interval: "1d"
  });

 const rows = result.quotes.map((day) => ({
  date: day.date.toISOString().slice(0, 10),
  open: day.open?.toFixed(2),
  high: day.high?.toFixed(2),
  low: day.low?.toFixed(2),
  close: day.close?.toFixed(2)
}));

console.table(rows);
const daysWithClosingPrices = result.quotes.filter((day) => day.close != null);

if (daysWithClosingPrices.length > 0) {
  const highest = daysWithClosingPrices.reduce((best, day) =>
    day.close > best.close ? day : best
  );

  const date = highest.date.toISOString().slice(0, 10);
  console.log(`${symbol} closed highest on ${date} at $${highest.close.toFixed(2)}.`);
}
writeFileSync("prices.json", JSON.stringify({ symbol, prices: result.quotes }, null, 2));
console.log("Saved prices.json");
}

showPrices().catch((error) => {
  console.error(error.message);
});