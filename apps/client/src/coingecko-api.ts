const API_TOKEN = import.meta.env.VITE_COINGECKO_API_KEY;
const BASE_URL = "https://api.coingecko.com/api/v3";
let cache: null = null;

export default {
  async getCrypto() {
    if (cache) return cache;
    const res = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,ripple`
    );

    cache = await res.json();
    return cache;
  },
};
