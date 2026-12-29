import WineNutrition from "@components/WineNutrition";

const cabernetData = {
  name: "Cabernet Cortis",
  vintage: "2026",
  wineType: "Wino czerwone wytrawne",
  alcoholContent: "12.0",
  energyValueKj: "290",
  caloriesPer100ml: "72",
  fat: "0",
  saturatedFat: "0",
  carbohydratesPer100ml: "0",
  sugarsPer100ml: "0",
  protein: "0",
  salt: "0",
  sulphites: "Zawiera siarczyny",
  allergens: "Może zawierać śladowe ilości białka jaja i mleka",
  servingTemp: "16-18°C",
  region: "Dolina Wisły",
  grapeVariety: "Cabernet Cortis",
  producer: "Aurum Terra",
  description:
    "Z gron odmiany Cabernet Cortis, leżakowane w beczce z francuskiego dębu. W aromacie i smaku ciemne owoce leśne, jeżyna i czarna porzeczka łączą się z nutami przypraw oraz subtelnym akcentem beczki. Wytrawne, o wyraźnej strukturze i trwałym finiszu. Idealne do: pieczonych mięs i wołowiny, dziczyzny i grzybów, dojrzewających serów twardych, wędlin i pieczeni.",
  characteristics: "wytrawne • beczkowe • owocowe",
  color: "#F2A7BC", // Pink from label
  image: "/wines/cabernet-cortis-26.jpg",
};

export default function CabernetCortis26() {
  return <WineNutrition wineData={cabernetData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
CabernetCortis26.getLayout = function getLayout(page) {
  return page;
};
