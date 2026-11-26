import WineNutrition from "@components/WineNutrition";

const cuveeData = {
  name: "Cuvée No. 1",
  vintage: "2026",
  wineType: "Wino czerwone wytrawne",
  alcoholContent: "12.0",
  energyValueKj: "274",
  caloriesPer100ml: "66",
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
  grapeVariety: "Léon Millot, Maréchal Foch",
  producer: "Aurum Terra",
  description:
    "Kupaż odmian Léon Millot i Maréchal Foch, leżakowany w beczce dębowej. Wyczuwalne ciemne owoce, nuty ziół oraz głębia nadana przez dąb. Wytrawne, o pełnej strukturze, miękkości i wyrazistym finiszu. Idealne do: pieczeni i duszonych mięs, dań z grzybami leśnymi, dojrzewających serów i wędlin, dań na chłodniejsze wieczory.",
  characteristics: "wytrawne • beczkowe • treściwe",
  color: "#722F37", // Deep red (no Cuvée label yet)
};

export default function CuveeNo126() {
  return <WineNutrition wineData={cuveeData} />;
}

// This page doesn't use the main Layout component to avoid navigation and footer
CuveeNo126.getLayout = function getLayout(page) {
  return page;
};
