export const SHOP = {
  name: "Little Paws Pet Shop",
  owner: "Salil V",
  address: "7R2R+49R, Palazhi, Pantheeramkavu, Kerala 673014, India",
  plusCode: "7R2R+49R",
  locality: "Palazhi, Pantheeramkavu, Kozhikode",
  phoneDisplay: "+91 90726 83385",
  phoneTel: "+919072683385",
  whatsapp: "919072683385",
  phone2Display: "+91 89434 10634",
  phone2Tel: "+918943410634",
  landmark: "Near Bharath Petrol Pump, Palazhi",
};

export const mapsQuery = encodeURIComponent(`${SHOP.plusCode} Palazhi Pantheeramkavu Kerala 673014`);
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

export function waLink(message?: string) {
  const base = `https://wa.me/${SHOP.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const GENERAL_MESSAGE = "Hi Little Paws Pet Shop, I'd like to ask about your products.";

export function productMessage(name: string) {
  return `Hi Little Paws Pet Shop, I'm interested in ${name}. Could you please share the price and availability?`;
}

export const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  heroDogCat: "1548199973-03cce0bbc87b",
  dog: "1587300003388-59208cc962cb",
  cat: "1514888286974-6c03e2ca1dba",
  catDog: "1450778869180-41d0601e046e",
  goldfish: "1522069169874-c58ec4b76be5",
  clownfish: "1535591273668-578e31182c4f",
  frenchie: "1583511655857-d19b40a7a54e",
  retriever: "1544568100-847a948585b9",
  grooming: "1516734212186-a967f81ad0d7",
  hamster: "1425082661705-1834bfd09dca",
};

export const SHOP_PHOTOS = [
  { src: "/shop/storefront.jpg", alt: "Little Paws Pet Shop storefront with the logo sign, fish and bird window art" },
  { src: "/shop/shelves.jpg", alt: "Shelves stocked with dog and cat food, accessories and aquariums inside the shop" },
  { src: "/shop/aquariums.jpg", alt: "Rows of glass aquariums with fish and plants at Little Paws" },
];

export type Category = {
  id: string;
  title: string;
  blurb: string;
  image: string;
  alt: string;
  items: string[];
};

export const CATEGORIES: Category[] = [
  {
    id: "dogs",
    title: "Dogs",
    blurb: "Food, treats, walking gear and comfort for your four-legged best friend.",
    image: IMAGES.retriever,
    alt: "Happy golden-brown dog with its tongue out",
    items: ["Dog food", "Treats and biscuits", "Collars and leashes", "Harnesses", "Toys", "Grooming accessories", "Feeding bowls", "Beds and comfort accessories"],
  },
  {
    id: "cats",
    title: "Cats",
    blurb: "Everything for curious, cuddly cats, from meals to playtime.",
    image: IMAGES.cat,
    alt: "Black and white cat resting its paws on a ledge",
    items: ["Cat food", "Cat treats", "Cat toys", "Litter and litter accessories", "Feeding bowls", "Grooming products", "Collars and other accessories"],
  },
  {
    id: "fish",
    title: "Fish & Aquariums",
    blurb: "Fish food and aquarium gear to keep your underwater world thriving.",
    image: "/shop/aquariums.jpg",
    alt: "Rows of glass aquariums with fish and plants at Little Paws",
    items: ["Fish food", "Aquarium accessories", "Fish tanks", "Filters and air pumps", "Decorative aquarium items", "Aquarium maintenance accessories"],
  },
  {
    id: "other",
    title: "Other Pet Essentials",
    blurb: "Everyday care, feeding and cleaning supplies for all kinds of pets.",
    image: IMAGES.hamster,
    alt: "Small hamster holding its paws together",
    items: ["General pet-care products", "Feeding accessories", "Cleaning accessories", "Everyday pet essentials"],
  },
];

export type Product = { name: string; category: string; image: string; alt: string };

// SAMPLE products only — replace with real inventory. No prices or stock are asserted.
export const SAMPLE_PRODUCTS: Product[] = [
  { name: "Premium dog food", category: "Dogs", image: IMAGES.dog, alt: "Dog looking happy" },
  { name: "Cat food", category: "Cats", image: IMAGES.catDog, alt: "Cat and dog cuddling in the grass" },
  { name: "Dog chew toys", category: "Dogs", image: IMAGES.frenchie, alt: "French bulldog in a yellow sweater" },
  { name: "Pet collars and leashes", category: "Dogs", image: IMAGES.heroDogCat, alt: "Corgi and terrier running outdoors" },
  { name: "Cat toys", category: "Cats", image: IMAGES.cat, alt: "Alert black and white cat" },
  { name: "Fish food", category: "Fish & Aquariums", image: IMAGES.goldfish, alt: "Orange goldfish on a dark background" },
  { name: "Aquarium filters", category: "Fish & Aquariums", image: IMAGES.clownfish, alt: "Clownfish in an aquarium" },
  { name: "Pet feeding bowls", category: "Other Pet Essentials", image: IMAGES.grooming, alt: "Golden retriever being cared for" },
];
