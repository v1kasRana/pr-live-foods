const asset = (path) => `/assets/${path}`;
const samosaImage = asset("snacks/samosa.webp");
const maggiPlainImage = asset("snacks/maggi_plain.webp");
const maggiVegImage = asset("snacks/maggi_veg.webp");
const chanaSamosaImage = asset("snacks/chana_samosa.webp");
const samosaChaatImage = asset("snacks/samosa_chaat.webp");
const cholleKulcheImage = asset("snacks/cholle_kulche.webp");
const breadPakoraImage = asset("snacks/bread_pakora.webp");
const bunSamosaImage = asset("snacks/bun_samosa.webp");
const pavBhajiImage = asset("snacks/pav_bhaji.webp");
const bedmiPooriImage = asset("snacks/bedmi_poori.webp");
const amritsariNaanImage = asset("tandoori/1_Amritsari_Naan_with_Cholle.webp");
const butterNaanImage = asset("tandoori/2_Butter_Naan_with_Chole.webp");
const lachaNaanImage = asset("tandoori/3_Lacha_Naan_with_Chole.webp");
const onionNaanImage = asset("tandoori/4_Onion_Naan_with_Chole.webp");
const garlicNaanImage = asset("tandoori/5_Garlic_Naan_with_Chole.webp");
const paneerNaanImage = asset("tandoori/6_Paneer_Naan_with_Chole.webp");
const churChurNaanImage = asset("tandoori/7_Chur_Chur_Naan.webp");
const mixNaanImage = asset("tandoori/8_Mix_Naan.webp");
const rajmaRiceImage = asset("rice/1_Rajma_Rice.webp");
const cholleRiceImage = asset("rice/2_Cholle_Rice.webp");
const kadhiChawalImage = asset("rice/3_Kadhi_Chawal.webp");
const daalChawalImage = asset("rice/4_Daal_Chawal.webp");
const paneerGravyRiceImage = asset("rice/5_Paneer_Gravy_Rice.webp");
const jeeraPaneerRiceImage = asset("rice/6_Jeera_Paneer_Rice.webp");
const jeeraMasalaRiceImage = asset("rice/7_Jeera_Masala_Rice.webp");
const matarMasalaRiceImage = asset("rice/8_Matar_Masala_Rice.webp");
const coffeeImage = asset("beverages/1_Coffee.webp");
const blackCoffeeImage = asset("beverages/2_Black_Coffee.webp");
const greenTeaImage = asset("beverages/3_Green_Tea.webp");
const lassiImage = asset("beverages/4_Lassi.webp");
const bananaShakeImage = asset("beverages/5_Banana_Shake.webp");
const coldCoffeeImage = asset("beverages/6_Cold_Coffee.webp");
const oreoShakeImage = asset("beverages/7_Oreo_Shake.webp");
const chocolateShakeImage = asset("beverages/8_Chocolate_Shake.webp");
const standardPlusComboImage = asset("meals/1_Standard_Plus_Combo.webp");
const premiumVegComboImage = asset("meals/2_Premium_Veg_Combo.webp");
const eggCurryComboImage = asset("meals/3_Egg_Curry_Combo.webp");
const soyaChaapGravyComboImage = asset("meals/4_Soya_Chaanp_Gravy_Combo.webp");
const storyTableImage = asset("meals/story-table.jpg");
const tandooriImage = asset("tandoori/indian-food.jpg");
const mealSpreadImage = asset("meals/meal-spread.jpg");
const standardAddonImage = asset("add-ons/1_Standard_Item.webp");
const premiumAddonImage = asset("add-ons/2_Premium_Item.webp");
const rotiImage = asset("add-ons/3_Roti.webp");
const butterRotiImage = asset("add-ons/4_Butter_Roti.webp");
const butterNaanAddonImage = asset("add-ons/5_Butter_Naan.webp");
const plainNaanImage = asset("add-ons/6_Plain_Naan.webp");
const riceAddonImage = asset("add-ons/7_Rice.webp");
const raitaImage = asset("add-ons/8_Raita.webp");
const eggCurryBowlImage = asset("add-ons/9_Egg_Curry_Bowl.webp");
const cheeseTomatoImage = asset("add-ons/10_Cheese_Tomato.webp");
const kadhaiPaneerImage = asset("add-ons/11_Kadhai_Paneer.webp");
const mattarPaneerImage = asset("add-ons/12_Mattar_Paneer.webp");
const paneerButterMasalaImage = asset("add-ons/13_Paneer_Butter_Masala.webp");
const jeeraAlooImage = asset("add-ons/14_Jeera_Aloo.webp");
const sideSaladImage = asset("add-ons/side-salad.jpg");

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
  "Maggi Plain": maggiPlainImage,
  "Maggi Veg": maggiVegImage,
  "Chana Samosa": chanaSamosaImage,
  "Samosa Chaat": samosaChaatImage,
  "Cholle Kulche": cholleKulcheImage,
  "Bread Pakora": breadPakoraImage,
  "Bun Samosa": bunSamosaImage,
  "Pav Bhaji": pavBhajiImage,
  "Bedmi Poori": bedmiPooriImage,
  "Amritsari Naan with Cholle": amritsariNaanImage,
  "Butter Naan with Chole": butterNaanImage,
  "Lacha Naan with Chole": lachaNaanImage,
  "Onion Naan with Chole": onionNaanImage,
  "Garlic Naan with Chole": garlicNaanImage,
  "Paneer Naan with Chole": paneerNaanImage,
  "Chur Chur Naan": churChurNaanImage,
  "Mix Naan": mixNaanImage,
  "Rajma Rice": rajmaRiceImage,
  "Cholle Rice": cholleRiceImage,
  "Kadhi Chawal": kadhiChawalImage,
  "Daal Chawal": daalChawalImage,
  "Paneer Gravy Rice": paneerGravyRiceImage,
  "Jeera Paneer Rice": jeeraPaneerRiceImage,
  "Jeera Masala Rice": jeeraMasalaRiceImage,
  "Matar Masala Rice": matarMasalaRiceImage,
  "Black Coffee": blackCoffeeImage,
  "Green Tea": greenTeaImage,
  "Lassi": lassiImage,
  "Banana Shake": bananaShakeImage,
  "Cold Coffee": coldCoffeeImage,
  "Oreo Shake": oreoShakeImage,
  "Chocolate Shake": chocolateShakeImage,
  "Coffee": coffeeImage,
  "Standard+ (2 standard dishes + 4 chapati + raita + salad)": standardPlusComboImage,
  "Premium Veg (1 premium dish + 1 standard dish + 3 roti + 1 rice + salad + raita)": premiumVegComboImage,
  "Egg Curry": eggCurryComboImage,
  "Soya Chaap Gravy (4 roti + salad)": soyaChaapGravyComboImage,
  "Standard Item": standardAddonImage,
  "Premium Item": premiumAddonImage,
  "Roti": rotiImage,
  "Butter Roti": butterRotiImage,
  "Butter Naan": butterNaanAddonImage,
  "Plain Naan": plainNaanImage,
  "Rice": riceAddonImage,
  "Raita": raitaImage,
  "Egg Curry Bowl": eggCurryBowlImage,
  "Cheese Tomato": cheeseTomatoImage,
  "Kadhai Paneer": kadhaiPaneerImage,
  "Mattar Paneer": mattarPaneerImage,
  "Paneer Butter Masala": paneerButterMasalaImage,
  "Jeera Aloo": jeeraAlooImage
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
