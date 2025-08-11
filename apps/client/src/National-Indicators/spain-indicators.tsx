import { useEffect, useState } from "react";
import worldbankApi from "./worldbank-api";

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
      <h2>Spanish Economic Indicators</h2>

      <p>Inflation {inflation.toFixed(2)}%</p>
      <p>Unemployment {unemployment.toFixed(2)}%</p>
      <p>GDP ${gdp.toLocaleString()}</p>
      <p>GDP Per Capita ${GdpPCap.toLocaleString()}</p>
    </>
  );
}
