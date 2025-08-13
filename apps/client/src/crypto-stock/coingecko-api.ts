// const API_TOKEN = import.meta.env.VITE_COINGECKO_API_KEY;
const BASE_URL = "https://api.coingecko.com/api/v3";
let cache: null = null;

export default {
  async getCrypto() {
    if (cache) return cache;
    const res = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,ripple,dogecoin,cardano&price_change_percentage=24h`
    );
    if (!res.ok) throw new Error(await res.text());
    cache = await res.json();
    return cache;
  },
  async getHistoricalPrices(coinId: string, days: number | string) {
    const res = await fetch(
      `${BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
    );
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    console.log(data);
    console.log(data.prices);
    return (await res.json()).prices;
  },
};
