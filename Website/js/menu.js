const MENU_DATA = {
  veg: [
    {
      day: "Monday",
      emoji: "🌿",
      breakfast: { name: "Idli + Sambar + Coconut Chutney", desc: "Soft steamed rice cakes with lentil stew" },
      lunch: { name: "Sambar Rice + Rasam + Papadam + Curd", desc: "Classic Tamil thali with lentil sides" },
      dinner: { name: "Chapati + Dal Makhani + Pickle", desc: "Wheat flatbread with creamy lentil curry" },
      snack: "Murukku + Filter Coffee"
    },
    {
      day: "Tuesday",
      emoji: "🍃",
      breakfast: { name: "Ven Pongal + Gotsu + Filter Coffee", desc: "Creamy rice-lentil porridge with spiced stew" },
      lunch: { name: "Tamarind Rice + Kootu + Mor Kuzhambu", desc: "Tangy puliyodarai with coconut vegetable dish" },
      dinner: { name: "Idiyappam + Coconut Milk + Banana", desc: "String hoppers with sweetened coconut milk" },
      snack: "Bajji + Tea"
    },
    {
      day: "Wednesday",
      emoji: "🌾",
      breakfast: { name: "Masala Dosa + Tomato Chutney + Sambar", desc: "Crispy crepe with spiced potato filling" },
      lunch: { name: "Keerai Rice + Rasam + Papad + Curd", desc: "Spinach rice with pepper-tamarind soup" },
      dinner: { name: "Roti + Chana Masala + Raita", desc: "Whole wheat bread with spiced chickpeas" },
      snack: "Sundal + Lemon Tea"
    },
    {
      day: "Thursday",
      emoji: "🍀",
      breakfast: { name: "Upma + Coconut Chutney + Filter Coffee", desc: "Semolina porridge with cashews and curry leaves" },
      lunch: { name: "Lemon Rice + Kootu + Vadai + Curd", desc: "Tangy rice with crispy lentil fritters" },
      dinner: { name: "Idli + Sambar + Green Chutney", desc: "Soft idlis with mint-coriander chutney" },
      snack: "Ribbon Pakoda + Tea"
    },
    {
      day: "Friday",
      emoji: "🌺",
      breakfast: { name: "Idli + Podi + Ghee + Filter Coffee", desc: "Idlis dipped in spiced gun powder with ghee" },
      lunch: { name: "Curd Rice + Mango Pickle + Appalam", desc: "Creamy yogurt rice — ultimate comfort food" },
      dinner: { name: "Parotta + Salna + Raita", desc: "Flaky layered bread with vegetable gravy" },
      snack: "Vada + Sambar"
    },
    {
      day: "Saturday",
      emoji: "🎋",
      breakfast: { name: "Set Dosa + Coconut Chutney + Sambar", desc: "Soft spongy dosas in a set of three" },
      lunch: { name: "Sambar Rice + Poriyal + Rasam + Papadam", desc: "Full meals with stir-fried vegetable side" },
      dinner: { name: "Chapati + Palak Paneer + Dal", desc: "Creamy spinach curry with cottage cheese" },
      snack: "Rava Kesari + Coffee"
    },
    {
      day: "Sunday",
      emoji: "🌸",
      breakfast: { name: "Puri + Potato Masala + Filter Coffee", desc: "Fried puffed bread with spiced potato curry" },
      lunch: { name: "Veg Biryani + Raita + Brinjal Curry", desc: "Aromatic basmati rice with whole spices" },
      dinner: { name: "Dosa + Sambar + Onion Chutney", desc: "Classic crispy dosa dinner to end the week" },
      snack: "Payasam + Papadam"
    }
  ],
  nonveg: [
    {
      day: "Monday",
      emoji: "🍗",
      breakfast: { name: "Idli + Chicken Sambar + Chutney", desc: "Soft idlis with meaty lentil stew" },
      lunch: { name: "Chicken Curry Rice + Rasam + Papadam", desc: "Spicy Chettinad chicken with steamed rice" },
      dinner: { name: "Roti + Mutton Keema + Raita", desc: "Spiced minced mutton with wheat flatbread" },
      snack: "Chicken Pakora + Tea"
    },
    {
      day: "Tuesday",
      emoji: "🐟",
      breakfast: { name: "Egg Dosa + Tomato Chutney + Coffee", desc: "Crispy dosa topped with beaten egg" },
      lunch: { name: "Fish Curry Rice + Kootu + Curd", desc: "Tangy tamarind fish curry with rice" },
      dinner: { name: "Idiyappam + Chicken Stew", desc: "String hoppers with Kerala-style coconut stew" },
      snack: "Fish Cutlet + Coffee"
    },
    {
      day: "Wednesday",
      emoji: "🥚",
      breakfast: { name: "Bread Omelette + Filter Coffee", desc: "Spiced egg omelette with toasted bread" },
      lunch: { name: "Prawn Masala Rice + Rasam + Papadam", desc: "Spiced prawns tossed with basmati rice" },
      dinner: { name: "Chapati + Egg Curry + Pickle", desc: "Rich boiled egg curry with whole spices" },
      snack: "Egg Bajji + Tea"
    },
    {
      day: "Thursday",
      emoji: "🍖",
      breakfast: { name: "Ven Pongal + Chicken Gravy + Coffee", desc: "Classic pongal elevated with chicken side" },
      lunch: { name: "Chicken Biryani + Raita + Brinjal", desc: "Fragrant Dindigul-style chicken biryani" },
      dinner: { name: "Idli + Chicken Sambar", desc: "Night idlis with spiced chicken-lentil stew" },
      snack: "Mutton Bun + Tea"
    },
    {
      day: "Friday",
      emoji: "🦐",
      breakfast: { name: "Egg Parotta + Pepper Gravy", desc: "Flaky parotta shredded with spiced eggs" },
      lunch: { name: "Fish Fry Rice + Rasam + Curd", desc: "Crispy fried fish with rice and tangy soup" },
      dinner: { name: "Roti + Mutton Curry + Onion Salad", desc: "Slow-cooked mutton in aromatic spices" },
      snack: "Prawn Fry + Lemon Tea"
    },
    {
      day: "Saturday",
      emoji: "🍳",
      breakfast: { name: "Dosa + Egg Bhurji + Chutney", desc: "Crispy dosa with scrambled spiced eggs" },
      lunch: { name: "Chicken Chettinad Rice + Papadam + Raita", desc: "Boldly spiced Chettinad chicken with rice" },
      dinner: { name: "Parotta + Chicken Salna", desc: "Layered bread with rich tomato-onion gravy" },
      snack: "Boiled Egg + Coffee"
    },
    {
      day: "Sunday",
      emoji: "🎉",
      breakfast: { name: "Puri + Egg Masala + Filter Coffee", desc: "Puffed puri with curried boiled eggs" },
      lunch: { name: "Mutton Biryani + Raita + Brinjal", desc: "Slow-dum cooked mutton biryani feast" },
      dinner: { name: "Idli + Prawn Sambar + Chutney", desc: "Light idlis with prawn-lentil stew" },
      snack: "Chicken 65 + Tea"
    }
  ]
};

const PLANS = [
  {
    id: "basic",
    name: "Basic Plan",
    price: 2000,
    color: "#1A7F3C",
    bg: "#E8F8EE",
    border: "#A8DFB8",
    icon: "🌿",
    meals: "2 meals/day",
    features: ["Breakfast + Lunch", "7 days a week", "Standard thali", "Takeaway option"]
  },
  {
    id: "healthy",
    name: "Healthy Plan",
    price: 3000,
    color: "#FF6B00",
    bg: "#FFF3E8",
    border: "#FFB87A",
    icon: "🌾",
    meals: "3 meals/day",
    popular: true,
    features: ["Breakfast + Lunch + Dinner", "7 days a week", "Balanced thali", "Home delivery", "Nutritionist approved"]
  },
  {
    id: "choice",
    name: "Choice Plan",
    price: 4000,
    color: "#9B1B30",
    bg: "#FEE8ED",
    border: "#F5AABC",
    icon: "👑",
    meals: "3 meals + snacks",
    features: ["All 3 meals + Evening snack", "7 days a week", "Premium thali", "Priority delivery", "Customisable items", "Weekly special dish"]
  }
];
