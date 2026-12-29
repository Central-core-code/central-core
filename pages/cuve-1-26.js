import WineNutrition from "@components/WineNutrition";

const cuveeData = {
  name: "Cuvée №1",
  vintage: "2026",
  wineType: "Wino czerwone wytrawne",
  alcoholContent: "12",
  energyValueKj: "274",
  caloriesPer100ml: "66",
  carbohydratesPer100ml: "0",
  sugarsPer100ml: "0",
  fat: "0",
  saturatedFat: "0",
  protein: "0",
  salt: "0",
  sulphites: "Zawiera siarczyny",
  allergens: "Może zawierać śladowe ilości białka jaja i mleka",
  volume: "750 ml",
  region: "Złoty Stok, Góry Złote",
  producer: "Central-Core Konrad Ogielski",
  producerAddress: ["Winnica Aurum Terra", "ul. Staszica 16/1", "57-250 Złoty Stok"],
  grapeVariety: "Léon Millot, Maréchal Foch",
  servingTemp: "16-18°C",
  batch: "L-CUV/01/26",
  description:
    "Kupaż odmian Léon Millot i Maréchal Foch, leżakowany w beczce dębowej. Wyczuwalne ciemne owoce, nuty ziół oraz głębia nadana przez dąb. Wytrawne, o pełnej strukturze, miękkości i wyrazistym finiszu.",
  characteristics: "wytrawne · beczkowe · treściwe",
  pairings: [
    "pieczeni i duszonych mięs",
    "dań z grzybami leśnymi",
    "dojrzewających serów i wędlin",
  ],
  image: "/wines/cuvee-1-26.jpg",
  theme: {
    label: "#2C0C33",
    page: "#0B0B0B",
    accent: "#B590C6",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.68)",
    line: "rgba(255, 255, 255, 0.3)",
    panel: "#333333",
  },
};

export default function Cuvee126() {
  return <WineNutrition wineData={cuveeData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
Cuvee126.getLayout = function getLayout(page) {
  return page;
};
