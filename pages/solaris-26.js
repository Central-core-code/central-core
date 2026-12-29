import WineNutrition from "@components/WineNutrition";

const solarisData = {
  name: "Solaris",
  vintage: "2026",
  wineType: "Wino białe półsłodkie",
  alcoholContent: "12",
  energyValueKj: "306,5",
  caloriesPer100ml: "74",
  carbohydratesPer100ml: "1.5",
  sugarsPer100ml: "1.5",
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
  grapeVariety: "Solaris",
  servingTemp: "8-10°C",
  batch: "L-SOL/01/26",
  description:
    "Na bazie gron odmiany Solaris. Urzeka aromatami grejpfruta, limonki i dojrzałych cytrusów, wzbogaconych delikatną nutą owoców tropikalnych. Naturalny cukier resztkowy subtelnie równoważy żywą kwasowość, tworząc harmonijne, soczyste i niezwykle świeże wino o długim finiszu.",
  characteristics: "krągłe · harmonijne · egzotyczne",
  pairings: [
    "kuchni azjatyckiej i pikantnej",
    "serów z niebieską pleśnią",
    "deserów owocowych i tarty cytrynowej",
  ],
  image: "/wines/solaris-26.jpg",
  theme: {
    label: "#FBE0D0",
    page: "#FFFDF6",
    accent: "#D97C52",
    text: "#231F1A",
    muted: "rgba(35, 31, 26, 0.65)",
    line: "rgba(35, 31, 26, 0.25)",
    panel: "#FCF1EA",
  },
};

export default function Solaris26() {
  return <WineNutrition wineData={solarisData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
Solaris26.getLayout = function getLayout(page) {
  return page;
};
