import WineNutrition from "@components/WineNutrition";

const cabernetData = {
  name: "Cabernet Cortis",
  vintage: "2026",
  wineType: "Wino czerwone wytrawne",
  alcoholContent: "12",
  energyValueKj: "290",
  caloriesPer100ml: "72",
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
  grapeVariety: "Cabernet Cortis",
  servingTemp: "16-18°C",
  batch: "L-CC/01/26",
  description:
    "Z gron odmiany Cabernet Cortis, leżakowane w beczce z francuskiego dębu. W aromacie i smaku ciemne owoce leśne, jeżyna i czarna porzeczka łączą się z nutami przypraw oraz subtelnym akcentem beczki. Wytrawne, o wyraźnej strukturze i trwałym finiszu.",
  characteristics: "wytrawne · beczkowe · owocowe",
  pairings: [
    "pieczonych mięs i wołowiny",
    "dziczyzny i grzybów",
    "dojrzewających, twardych serów",
  ],
  image: "/wines/cabernet-cortis-26.jpg",
  theme: {
    label: "#2A0A1F",
    page: "#0B0B0B",
    accent: "#D4879C",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.68)",
    line: "rgba(255, 255, 255, 0.3)",
    panel: "#333333",
  },
};

export default function CabernetCortis26() {
  return <WineNutrition wineData={cabernetData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
CabernetCortis26.getLayout = function getLayout(page) {
  return page;
};
