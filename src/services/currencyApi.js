const BASE_CURRENCY = "USD";

const FALLBACK_RATES = {
  EUR: 0.92,
  GBP: 0.78,
  PLN: 3.93,
};

function normalizeCurrency(currency) {
  return String(currency || "EUR").trim().toUpperCase();
}

function assertValidRate(rate, source, targetCurrency) {
  const normalizedRate = Number(rate);

  if (!Number.isFinite(normalizedRate) || normalizedRate <= 0) {
    throw new Error(`${source}: в ответе API нет курса для ${targetCurrency}`);
  }

  return normalizedRate;
}

async function fetchJson(url, source) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${source}: API вернул ошибку ${response.status}`);
  }

  return response.json();
}

async function getRateFromFrankfurterV2(targetCurrency) {
  const url = `https://api.frankfurter.dev/v2/rate/${BASE_CURRENCY}/${targetCurrency}`;
  const data = await fetchJson(url, "Frankfurter v2");

  return {
    rate: assertValidRate(data?.rate, "Frankfurter v2", targetCurrency),
    source: "Frankfurter API v2",
    isFallback: false,
  };
}

async function getRateFromFrankfurterV1(targetCurrency) {
  const url = new URL("https://api.frankfurter.dev/v1/latest");
  url.searchParams.set("base", BASE_CURRENCY);
  url.searchParams.set("symbols", targetCurrency);

  const data = await fetchJson(url, "Frankfurter v1");

  return {
    rate: assertValidRate(data?.rates?.[targetCurrency], "Frankfurter v1", targetCurrency),
    source: "Frankfurter API v1",
    isFallback: false,
  };
}

async function getRateFromExchangeRateApi(targetCurrency) {
  const url = `https://open.er-api.com/v6/latest/${BASE_CURRENCY}`;
  const data = await fetchJson(url, "ExchangeRate API");

  return {
    rate: assertValidRate(data?.rates?.[targetCurrency], "ExchangeRate API", targetCurrency),
    source: "ExchangeRate API",
    isFallback: false,
  };
}

async function getRateFromLegacyFrankfurter(targetCurrency) {
  const url = new URL("https://api.frankfurter.app/latest");
  url.searchParams.set("from", BASE_CURRENCY);
  url.searchParams.set("to", targetCurrency);

  const data = await fetchJson(url, "Frankfurter legacy");

  return {
    rate: assertValidRate(data?.rates?.[targetCurrency], "Frankfurter legacy", targetCurrency),
    source: "Frankfurter legacy API",
    isFallback: false,
  };
}

function getDemoRate(targetCurrency, errors) {
  const demoRate = FALLBACK_RATES[targetCurrency];

  if (!demoRate) {
    throw new Error(
      `Не удалось получить курс ${targetCurrency}. Ошибки: ${errors
        .map((error) => error.message)
        .join(" | ")}`
    );
  }

  return {
    rate: demoRate,
    source: "демо-курс, API сейчас недоступен",
    isFallback: true,
  };
}

export async function getCurrencyRate(target = "EUR") {
  const targetCurrency = normalizeCurrency(target);

  if (targetCurrency === BASE_CURRENCY) {
    return {
      rate: 1,
      source: "base currency",
      isFallback: false,
    };
  }

  const providers = [
    getRateFromFrankfurterV2,
    getRateFromFrankfurterV1,
    getRateFromExchangeRateApi,
    getRateFromLegacyFrankfurter,
  ];
  const errors = [];

  for (const provider of providers) {
    try {
      return await provider(targetCurrency);
    } catch (error) {
      errors.push(error);
      console.warn(error.message);
    }
  }

  return getDemoRate(targetCurrency, errors);
}
