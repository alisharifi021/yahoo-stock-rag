const { symbol, prices } = require("./prices.json");
const question = process.argv[2] ?? "Which day had the highest closing price?";

console.log(`Answer using only these Yahoo Finance rows for ${symbol}.`);
console.log("If the data doesn't answer the question, say so.");
console.table(prices.map((day) => ({
  date: day.date.slice(0, 10),
  close: day.close
})));
console.log(`Question: ${question}`);