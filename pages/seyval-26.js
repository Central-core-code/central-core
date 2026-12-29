import WineNutrition from "@components/WineNutrition";

const seyvalData = {
  name: "Seyval Blanc",
  vintage: "2026",
  wineType: "Wino białe wytrawne",
  alcoholContent: "12",
  energyValueKj: "286",
  caloriesPer100ml: "69",
  carbohydratesPer100ml: "0.5",
  sugarsPer100ml: "0.5",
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
  grapeVariety: "Seyval Blanc",
  servingTemp: "8-10°C",
  batch: "L-SEY/01/26",
  description:
    "Z gron odmiany Seyval Blanc. O wyraźnie świeżym, cytrusowym charakterze. W aromacie dominują cytrusy, skórka limonki oraz delikatne nuty białych kwiatów i zielonych owoców. Wyraźna kwasowość nadaje mu energii i lekkości, pozostawiając czysty, rześki finisz.",
  characteristics: "mineralne · rześkie · owocowe",
  pairings: [
    "ryb morskich i owoców morza",
    "kozich serów",
    "sałatek z winegretem",
    "wieprzowiny i drobiu",
  ],
  image: "/wines/seyval-26.jpg",
  theme: {
    label: "#F5F5CC",
    page: "#FFFDF6",
    accent: "#948F3A",
    text: "#231F1A",
    muted: "rgba(35, 31, 26, 0.65)",
    line: "rgba(35, 31, 26, 0.25)",
    panel: "#F7F6EC",
  },
};

export default function Seyval26() {
  return <WineNutrition wineData={seyvalData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
Seyval26.getLayout = function getLayout(page) {
  return page;
};
