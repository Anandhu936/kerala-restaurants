export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  isSpicy: boolean;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  image: string; // URL or local path
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'ambiance' | 'kitchen';
  image: string;
}

export const RESTAURANT_INFO = {
  name: "Tharavadu Heritage",
  tagline: "Authentic Kerala Culinary Experience",
  phone: "+91 484 234 5678",
  whatsapp: "+91 9876543210",
  email: "info@tharavaduheritage.com",
  address: "Heritage Road, Near Backwaters, Fort Kochi, Kerala - 682001",
  hours: [
    { days: "Monday - Friday", time: "11:00 AM - 10:30 PM" },
    { days: "Saturday - Sunday", time: "10:30 AM - 11:00 PM" },
  ],
  googleMapsLink: "https://maps.google.com/?q=Fort+Kochi+Kerala",
};

export const MENU_CATEGORIES = [
  { id: "all", name: "All Dishes" },
  { id: "kerala-meals", name: "Kerala Meals" },
  { id: "breakfast", name: "Breakfast" },
  { id: "biryani", name: "Biryani" },
  { id: "seafood", name: "Seafood" },
  { id: "chicken-beef", name: "Chicken & Beef" },
  { id: "snacks", name: "Snacks" },
  { id: "desserts", name: "Desserts" }
];

export const DISHES: Dish[] = [
  {
    id: "sadya",
    name: "Kerala Sadya",
    description: "An authentic, grand banquet meal served on a fresh banana leaf, featuring red parboiled rice, 24+ traditional curries including Avial, Thoran, Olan, Kalan, Sambar, Rasam, and three varieties of Payasam.",
    price: 349,
    category: "kerala-meals",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    isChefSpecial: true,
    image: "/images/sadya.png"
  },
  {
    id: "chicken-biryani",
    name: "Thalassery Chicken Biryani",
    description: "Aromatic short-grain Kaima rice cooked with tender chicken, slow-dum process with native Malabar spices, clarified butter, and garnished with fried cashew nuts and raisins.",
    price: 229,
    category: "biryani",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    isChefSpecial: true,
    image: "/images/chicken-biriyani.jpg"
  },
  {
    id: "beef-biryani",
    name: "Malabar Beef Biryani",
    description: "Traditional Malabar-style slow-dum biryani made with fragrant Kaima rice and tender beef chunks layered with caramelized onions, fresh herbs, and local spices.",
    price: 249,
    category: "biryani",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    image: "/images/beef-biriyani.jpg"
  },
  {
    id: "kada-biryani",
    name: "Malabar Kada Biryani",
    description: "A unique and exotic biryani featuring tender whole quail (kada) marinated in house-special spices, layered and slow-cooked with aromatic short-grain Kaima rice.",
    price: 269,
    category: "biryani",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    image: "/images/kada-biriyani.jpg"
  },
  {
    id: "prawn-biryani",
    name: "Malabar Prawn Biryani",
    description: "Fragrant rice slow-cooked with marinated fresh coastal prawns in a flavorful masala of green chilies, ginger, garlic, and fresh mint. A seafood lover's delight.",
    price: 289,
    category: "biryani",
    isVeg: false,
    isSpicy: true,
    image: "/images/prawn-biryani.jpg"
  },
  {
    id: "appam-stew",
    name: "Appam with Vegetable Stew",
    description: "Lacy, soft-centered fermented rice pancakes served with a rich, aromatic curry of mixed fresh vegetables simmered in freshly squeezed coconut milk and spices.",
    price: 149,
    category: "breakfast",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/appam.png"
  },
  {
    id: "fish-meals",
    name: "Fish Curry Meals",
    description: "Traditional Kerala parboiled rice served on a banana leaf, accompanied by a spicy clay-pot cooked Kingfish curry, cabbage thoran, moru curry (buttermilk), pickles, and crispy pappadam.",
    price: 249,
    category: "kerala-meals",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    image: "/images/meals.png"
  },

  {
    id: "puttu-kadala",
    name: "Puttu with Kadala Curry",
    description: "Steamed cylinders of ground rice and grated coconut layers, served with a fiery black chickpeas curry cooked in a roasted coconut gravy.",
    price: 129,
    category: "breakfast",
    isVeg: true,
    isSpicy: true,
    image: "/images/puttu.png"
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    description: "A thin, crispy fermented rice and lentil crepe stuffed with a spiced, savory potato mash (masala), served with fresh coconut chutneys and hot sambar.",
    price: 110,
    category: "breakfast",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/masala-dosa.jpg"
  },
  {
    id: "ghee-roast-dosa",
    name: "Ghee Roast Dosa",
    description: "A paper-thin, crispy golden crepe cooked with a generous amount of pure clarified butter (ghee), served with traditional chutneys and sambar.",
    price: 120,
    category: "breakfast",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/ghee-roast-dosa.jpg"
  },
  {
    id: "vada",
    name: "Medu Vada",
    description: "Crispy, deep-fried savory doughnut-shaped lentil fritters spiced with black pepper, ginger, and curry leaves. Soft on the inside, crunchy on the outside.",
    price: 25,
    category: "breakfast",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/vada.jpg"
  },

  {
    id: "beef-fry",
    name: "Malabar Beef Fry (Ularthiyathu)",
    description: "Tender chunks of beef slow-roasted with aromatic spices, crushed ginger-garlic, curry leaves, and toasted coconut slivers. A signature Kerala delicacy.",
    price: 199,
    category: "chicken-beef",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    image: "/images/beef.jpg"
  },
  {
    id: "porotta-beef",
    name: "Porotta with Beef Curry",
    description: "Flaky, multi-layered flatbread made of refined flour, beaten and stretched, served with a thick, robust, spice-rich Kerala beef gravy.",
    price: 219,
    category: "chicken-beef",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    image: "/images/poratta-beef.jpg"
  },
  {
    id: "karimeen-pollichathu",
    name: "Karimeen Pollichathu",
    description: "Pearl Spot fish marinated in a rich, fiery paste of shallots, red chilies, and local spices, wrapped in a banana leaf and shallow-grilled to perfection.",
    price: 389,
    category: "seafood",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    image: "/images/karimeen-pollichathe.png"
  },
  {
    id: "chicken-manchurian",
    name: "Chicken Manchurian",
    description: "A fiery and spicy Indo-Chinese dish prepared by deep-frying chicken pieces and tossing them in a tangy and savory sauce made with soy sauce, ginger, garlic, and chili.",
    price: 289,
    category: "chicken-beef",
    isVeg: false,
    isSpicy: true,
    isPopular: true,
    image: "/images/chicken-manchurian.png"
  },
  {
    id: "fish-mulakittathu",
    name: "Fish Mulakittathu",
    description: "Fish simmered in a rich, golden coconut milk gravy seasoned with mild green chilies, coriander, and curry leaves. A creamy, aromatic delicacy.",
    price: 389,
    category: "seafood",
    isVeg: false,
    isSpicy: false,
    image: "/images/fish-mulakittathe.png"
  },

  {
    id: "chemmeen-roast",
    name: "Kottayam Chemmeen Roast",
    description: "Fresh backwater prawns cooked in a thick gravy of roasted onions, tomato, green chilies, and kokum (Kudampuli) for a tangy and spicy kick.",
    price: 299,
    category: "seafood",
    isVeg: false,
    isSpicy: true,
    image: "/images/chemeen.jpg"
  },
  {
    id: "Chilli-Cauliflower",
    name: "Chilli Cauliflower",
    description: "Cauliflower florets tossed in a spicy, tangy Indo-Chinese sauce made with soy sauce, vinegar, ginger, garlic, and green chilies.",
    price: 259,
    category: "snacks",
    isVeg: true,
    isSpicy: true,
    image: "/images/chilli-cauliflower.jpg"
  },
  {
    id: "ullivada",
    name: "Ullivada",
    description: "Crispy and spiced deep-fried onion fritters made with sliced onions, ginger, green chilies, and fresh curry leaves. A perfect tea-time snack.",
    price: 69,
    category: "snacks",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/ullivada-snacks.jpg"
  },
  {
    id: "pazham-pori",
    name: "Pazham Pori (Banana Fritters)",
    description: "Traditional sweet banana fritters made by dipping ripe local Nendran banana slices in a light flour batter and deep-frying them to a golden crisp.",
    price: 15,
    category: "snacks",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/payampori.png"
  },
  {
    id: "elaneer-pudding",
    name: "Elaneer Pudding",
    description: "A premium, rich dessert made with tender coconut pulp (elaneer), fresh coconut milk, and condensed milk, flavored with cardamom, and served chilled.",
    price: 159,
    category: "desserts",
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: "/images/elaneer-pudding.jpg"
  }
];



export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Anand Krishna",
    role: "Food Critic, Kochi Times",
    rating: 5,
    comment: "The Sadya served here is a culinary pilgrimage. Each curry has the exact home-style flavor, and the Ada Pradhaman is simply out of this world.",
    date: "12 June 2026"
  },
  {
    id: "r2",
    name: "Meera Nair",
    role: "Regular Customer",
    rating: 5,
    comment: "Nothing beats their Appam and Veg Stew. The environment is extremely authentic, bringing back memories of my grandmother's house in Central Travancore.",
    date: "08 June 2026"
  },
  {
    id: "r3",
    name: "Richard D'Souza",
    role: "Travel Blogger",
    rating: 5,
    comment: "If you want to taste authentic, fiery Malabar Beef Fry and flaky Porotta in Kochi, Tharavadu Heritage is the place to be. Phenomenal service!",
    date: "28 May 2026"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Splendid Kerala Sadya Feast",
    category: "food",
    image: "/images/sadya.png"
  },
  {
    id: "g2",
    title: "Clay Pot Fish Curry Cooking",
    category: "kitchen",
    image: "/images/meals.png"
  },
  {
    id: "g3",
    title: "Heritage Dining Room Ambiance",
    category: "ambiance",
    image: "/images/ambiance.png"
  },
  {
    id: "g4",
    title: "Freshly Brewed Meter Tea",
    category: "food",
    image: "/images/tea.png"
  },
  {
    id: "g5",
    title: "Tender Thalassery Dum Biryani",
    category: "food",
    image: "/images/chicken-biryani.png"
  },
  {
    id: "g6",
    title: "Chef Grinding Fresh Spices",
    category: "kitchen",
    image: "/images/chef-special.png"
  }
];
