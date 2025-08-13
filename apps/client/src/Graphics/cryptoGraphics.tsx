import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, Tooltip } from "recharts";
import { Card } from "../components/ui/card";
export default function CryptoChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=365"
    )
      .then((res) => res.json())
      .then((data) => {
        const prices = data.prices.map(
          ([timestamp, price]: [number, number]) => ({
            date: new Date(timestamp).toLocaleDateString("es-ES", {
              day: "2-digit",
              month: "short",
            }),
            price: Number(price.toFixed(2)),
          })
        );
        setData(prices);
      });
  }, []);

  return (
    <>
      <h2 className="text-3xl font-semibold ">Chart</h2>
      <Card className="bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4">
        <p className="mb-4">BTC/USD</p>
        <div className="overflow-x-auto">
          <LineChart width={800} height={400} data={data}>
            <XAxis dataKey="date" />
            <Tooltip />
            <Line dataKey="price" dot={false} strokeWidth={2} />
          </LineChart>
        </div>
      </Card>
    </>
  );
}
