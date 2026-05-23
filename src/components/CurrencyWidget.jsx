import { useEffect, useState } from "react";
import { getCurrencyRate } from "../services/currencyApi.js";

export default function CurrencyWidget() {
  const [amount, setAmount] = useState(100);
  const [currency, setCurrency] = useState("EUR");
  const [currencyData, setCurrencyData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrentRequest = true;

    setError("");
    setCurrencyData(null);

    getCurrencyRate(currency)
      .then((data) => {
        if (isCurrentRequest) {
          setCurrencyData(data);
        }
      })
      .catch((apiError) => {
        console.error("Currency API error", apiError);

        if (isCurrentRequest) {
          setError("Курс временно недоступен");
        }
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [currency]);

  const normalizedAmount = Number(amount) || 0;
  const rate = currencyData?.rate ?? null;
  const convertedAmount = rate !== null ? (normalizedAmount * rate).toFixed(2) : null;
  const resultText = convertedAmount
    ? `${normalizedAmount} USD = ${convertedAmount} ${currency}`
    : "Загрузка...";

  return (
    <section className="currency-widget">
      <div>
        <p>External API</p>
        <h3>Currency converter</h3>
      </div>

      <input
        type="number"
        min="1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        aria-label="Amount in USD"
      />

      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
        <option value="PLN">PLN</option>
      </select>

      <strong>{error || resultText}</strong>

      {rate !== null && !error && (
        <span>
          Rate: 1 USD = {rate.toFixed(4)} {currency}
          {currencyData?.source ? ` · ${currencyData.source}` : ""}
        </span>
      )}
    </section>
  );
}
