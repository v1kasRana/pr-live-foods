import samosaImage from "./assets/snacks/samosa.jpg";
import cholleKulcheImage from "./assets/snacks/cholle-kulche.jpg";
import pavBhajiImage from "./assets/snacks/pav-bhaji.jpg";
import bedmiPooriImage from "./assets/snacks/bedmi-poori.jpg";
import rajmaRiceImage from "./assets/rice/rajma-rice.jpg";
import lassiImage from "./assets/beverages/lassi.jpg";
import coldCoffeeImage from "./assets/beverages/cold-coffee.jpg";
import chocolateShakeImage from "./assets/beverages/chocolate-shake.jpg";
import coffeeImage from "./assets/beverages/coffee.jpg";
import storyTableImage from "./assets/meals/story-table.jpg";
import tandooriImage from "./assets/tandoori/indian-food.jpg";
import mealSpreadImage from "./assets/meals/meal-spread.jpg";
import sideSaladImage from "./assets/add-ons/side-salad.jpg";

export const contact = {
  phones: ["9761206605", "7535806605"],
  email: "prlivefoods789@gmail.com",
  addresses: [
    "Marwah Studios, Film City, FC 14/15, Sector 16A, Noida",
    "Plot No. 2, Sector 17/A, Yamuna Expressway"
  ],
  hours: "24×7 open (as listed on the existing website)"
};

export const categories = [
  {
    name: "All Day Snacks",
    slug: "snacks",
    intro: "Street-food favourites and quick bites for every craving.",
    items: ["Samosa", "Maggi Plain", "Maggi Veg", "Chana Samosa", "Samosa Chaat", "Cholle Kulche", "Bread Pakora", "Bun Samosa", "Pav Bhaji", "Bedmi Poori"]
  },
  {
    name: "Tandoori Combo",
    slug: "tandoori",
    intro: "Naan favourites served with comforting cholle.",
    items: ["Amritsari Naan with Cholle", "Butter Naan with Chole", "Lacha Naan with Chole", "Onion Naan with Chole", "Garlic Naan with Chole", "Paneer Naan with Chole", "Chur Chur Naan", "Mix Naan"]
  },
  {
    name: "Rice Combo",
    slug: "rice",
    intro: "Homestyle rice bowls and classic Indian combinations.",
    items: ["Rajma Rice", "Cholle Rice", "Kadhi Chawal", "Daal Chawal", "Paneer Gravy Rice", "Jeera Paneer Rice", "Jeera Masala Rice", "Matar Masala Rice"]
  },
  {
    name: "Beverages",
    slug: "beverages",
    intro: "A refreshing sip, from classic coffee to creamy shakes.",
    items: ["Coffee", "Black Coffee", "Green Tea", "Lassi", "Banana Shake", "Cold Coffee", "Oreo Shake", "Chocolate Shake"]
  },
  {
    name: "Meal Combos",
    slug: "meals",
    intro: "Filling meal combinations for a satisfying everyday lunch.",
    items: ["Standard+ (2 standard dishes + 4 chapati + raita + salad)", "Premium Veg (1 premium dish + 1 standard dish + 3 roti + 1 rice + salad + raita)", "Egg Curry", "Soya Chaap Gravy (4 roti + salad)"]
  },
  {
    name: "Add-ons",
    slug: "addons",
    intro: "Add a little extra to make your meal complete.",
    items: ["Standard Item", "Premium Item", "Roti", "Butter Roti", "Butter Naan", "Plain Naan", "Rice", "Raita", "Egg Curry Bowl", "Cheese Tomato", "Kadhai Paneer", "Mattar Paneer", "Paneer Butter Masala", "Jeera Aloo"]
  }
];

export const foodImages = {
  "Samosa": samosaImage,
  "Cholle Kulche": cholleKulcheImage,
  "Pav Bhaji": pavBhajiImage,
  "Bedmi Poori": bedmiPooriImage,
  "Rajma Rice": rajmaRiceImage,
  "Lassi": lassiImage,
  "Cold Coffee": coldCoffeeImage,
  "Chocolate Shake": chocolateShakeImage,
  "Coffee": coffeeImage
};

export const categoryImages = {
  snacks: samosaImage,
  tandoori: tandooriImage,
  rice: rajmaRiceImage,
  beverages: coffeeImage,
  meals: mealSpreadImage,
  addons: sideSaladImage
};

export const fallbackImages = [storyTableImage, tandooriImage, mealSpreadImage, sideSaladImage];
