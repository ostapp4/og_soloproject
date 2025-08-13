import { useEffect, useState } from "react";
import worldbankApi from "./worldbank-api";
import { Card, CardHeader, CardTitle } from "../components/ui/card";

export default function SpanishIndicators() {
  const [inflation, setInflation] = useState<number | null>(null);
  const [unemployment, setUnemployment] = useState<number | null>(null);
  const [gdp, setGdp] = useState<number | null>(null);
  const [GdpPCap, setGdpPCap] = useState<number | null>(null);

  useEffect(() => {
    worldbankApi.getGDP().then(setGdp);
    worldbankApi.getInflation().then(setInflation);
    worldbankApi.getUnemployment().then(setUnemployment);
    worldbankApi.getGdpPCap().then(setGdpPCap);
  }, []);
  if (
    inflation === null ||
    gdp === null ||
    unemployment === null ||
    GdpPCap === null
  )
    return "Loading...";
  return (
    <>
      <h2 className="text-3xl font-semibold ">Spanish Economic Indicators</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4 h-24">
          <CardHeader className="flex items-center justify-center h-full">
            <CardTitle className="text-lg font-semibold text-center">
              UNEMPLOYMENT {unemployment.toFixed(2)}%
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4 h-24">
          <CardHeader className="flex items-center justify-center h-full">
            <CardTitle className="text-lg font-semibold text-center">
              INFLATION {inflation.toFixed(2)}%
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4 h-24">
          <CardHeader className="flex items-center justify-center h-full">
            <CardTitle className="text-lg font-semibold text-center">
              GDP {gdp.toLocaleString()} €
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#fafafa] rounded-xl shadow-sm border border-gray-100 p-4 h-24">
          <CardHeader className="flex items-center justify-center h-full">
            <CardTitle className="text-lg font-semibold text-center">
              GDP PER CAPITA {GdpPCap.toLocaleString()} €
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
    </>
  );
}
