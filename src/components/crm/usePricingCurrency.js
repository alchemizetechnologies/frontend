import { useSearchParams } from "react-router-dom";

// Illustrative INR per unit for the local pricing preview.
export const currencies = {
  USD: ["$", 85], GBP: ["£", 110], EUR: ["€", 95], AUD: ["A$", 55],
  SGD: ["S$", 65], JPY: ["¥", 0.58], COP: ["COP", 0.021], CAD: ["CAD", 62], INR: ["₹", 1]
};

export function usePricingCurrency() {
  const [params, setParams] = useSearchParams();
  const selected = params.get("currencyCode");
  const code = Object.hasOwn(currencies, selected) ? selected : "INR";
  function select(next) {
    const search = new URLSearchParams(params);
    search.set("currencyCode", next);
    setParams(search, {replace: true, preventScrollReset: true});
  }
  function format(text) {
    if (code === "INR") return text;
    const [symbol, rate] = currencies[code];
    return text.replace(/₹([\d,]+)/g, (_, amount) =>
      "≈" + symbol + Math.round(Number(amount.replaceAll(",", "")) / rate).toLocaleString("en-US"));
  }
  return {code, select, format};
}
