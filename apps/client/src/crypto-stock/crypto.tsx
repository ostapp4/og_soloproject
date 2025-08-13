import { useEffect, useState } from "react";
import CoinGeckoAPI from "./coingecko-api";
// import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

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
    CoinGeckoAPI.getHistoricalPrices("bitcoin", 3);
  }, []);

  return (
    <>
      <h2 className="text-3xl font-semibold tabular-nums @[250px]/card:text-3xl">
        Crypto
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coins.map((c) => (
          <Card
            key={c.id}
            className="@container/card bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {/* Línea 1: icono + nombre + ticker */}
                <div className="flex items-center gap-2">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-8 h-8 inline-block"
                  />
                  <span>{c.name}</span>
                  <span>({c.symbol.toUpperCase()})</span>
                </div>

                {/* Línea 2: precio + % */}
                <div className="mt-2">
                  ${c.current_price}{" "}
                  <span
                    className={
                      c.price_change_percentage_24h >= 0
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {c.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
              </CardTitle>
              <CardAction></CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm"></CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
