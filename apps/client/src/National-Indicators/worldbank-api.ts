const BASE_URL = "https://api.worldbank.org/v2";
const cache: any = {};

export default {
  async getSpanishIndicators(indicator: string) {
    if (cache[indicator]) return cache[indicator];
    const res = await fetch(
      `${BASE_URL}/country/ESP/indicator/${indicator}?format=json&per_page=1`
    );
    const data = await res.json();
    cache[indicator] = data[1][0].value;
    return cache[indicator];
  },

  getInflation() {
    return this.getSpanishIndicators("FP.CPI.TOTL.ZG");
  },
  getUnemployment() {
    return this.getSpanishIndicators("SL.UEM.TOTL.ZS");
  },
  getGDP() {
    return this.getSpanishIndicators("NY.GDP.MKTP.CD");
  },
  getGdpPCap() {
    return this.getSpanishIndicators("NY.GDP.PCAP.CD");
  },
};
