import { useEffect, useState } from "react";
import CoinGeckoAPI from "./coingecko-api";
type Coin = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
};
export default function Crypto() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [, setLoading] = useState(true);

  useEffect(() => {
    CoinGeckoAPI.getCrypto().then((data) => {
      setCoins(data as unknown as Coin[]);
      setLoading(false);
    });
  }, []);

  return (
    <>
      <h1>CRYPTO</h1>
      <ul>
        {coins.map((c) => (
          <li key={c.id}>
            <img src={c.image} alt={c.name} /> {c.name} (
            {c.symbol.toUpperCase()}): ${c.current_price} {"  "}
            <span>{c.price_change_percentage_24h.toFixed(2)}%</span>
          </li>
        ))}
      </ul>
    </>
  );
}
