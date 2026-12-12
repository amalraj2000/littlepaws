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
  instagram: "https://www.instagram.com/i.am.littlepaws",
  hours: "Mon–Sat 9:00 AM – 9:00 PM",
  hoursSunday: "Sun 9:00 AM – 1:00 PM",
  landmark: "Near Bharath Petrol Pump, Palazhi",
};

export const mapsQuery = encodeURIComponent(`${SHOP.plusCode} Palazhi Pantheeramkavu Kerala 673014`);
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

export function waLink(message?: string) {
  const base = `https://wa.me/${SHOP.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DELIVERY_MESSAGE = "Hi Little Paws Pet Shop, I'd like to order for home delivery. Could you help me with the products, price and delivery details?";

export const GENERAL_MESSAGE = "Hi Little Paws Pet Shop, I'd like to ask about your products.";

export function productMessage(name: string) {
  return `Hi Little Paws Pet Shop, I'm interested in ${name}. Could you please share the price and availability?`;
}

export function orderMessage(name: string, price: number | null) {
  return `Hi Little Paws Pet Shop, I'd like to order ${name}${price !== null ? ` (₹${price})` : ""}. Could you please confirm the price, availability and delivery?`;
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
    items: ["Cat food", "Drools cat food", "Me-O cat food", "Cat treats", "Cat toys", "Litter and litter accessories", "Feeding bowls", "Grooming products", "Collars and other accessories"],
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

export type Product = { name: string; category: string; categoryId: string; image: string; alt: string };

type Pic = { image: string; alt: string };
const SHOP_AQUARIUMS = "/shop/aquariums.jpg";

// Illustrative stock photos (Unsplash), one per product type. Replace with real product photos.
const PRODUCT_PICS: Record<string, Pic> = {
  "Dog food": { image: "1558788353-f76d92427f16", alt: "Golden retriever looking at the camera" },
  "Treats and biscuits": { image: "1568640347023-a616a30bc3bd", alt: "Bone-shaped dog biscuits on a pink background" },
  "Collars and leashes": { image: "1543466835-00a7907e9de1", alt: "Smiling beagle wearing a collar" },
  "Harnesses": { image: "1530281700549-e82e7bf110d6", alt: "Dog running through shallow water at the beach" },
  "Toys": { image: "1561037404-61cd46aa615b", alt: "Black, white and tan dog with floppy ears" },
  "Grooming accessories": { image: IMAGES.grooming, alt: "Golden retriever being groomed" },
  "Feeding bowls": { image: "1576201836106-db1758fd1c97", alt: "Puppy walking outdoors at sunset" },
  "Beds and comfort accessories": { image: "1535930749574-1399327ce78f", alt: "Dog wearing glasses resting beside an open book" },
  "Cat food": { image: "1519052537078-e6302a4968d4", alt: "Orange cat lying on a wooden floor" },
  "Drools Real Chicken Adult Cat Dry Food": { image: "1495360010541-f48722b34f7d", alt: "Tabby cat sitting on stairs" },
  "Drools cat food": { image: "1495360010541-f48722b34f7d", alt: "Tabby cat sitting on stairs" },
  "Me-O cat food": { image: "1518791841217-8f162f1e1131", alt: "Tabby cat lying on a sofa" },
  "Cat treats": { image: "1529778873920-4da4926a72c2", alt: "Tabby kitten sitting outdoors" },
  "Cat toys": { image: "1592194996308-7b43878e84a6", alt: "Cat reaching up a paw playfully" },
  "Litter and litter accessories": { image: "1494256997604-768d1f608cac", alt: "Cat peeking from under a blanket" },
  "Grooming products": { image: "1573865526739-10659fec78a5", alt: "Long-haired ginger cat lying on a table" },
  "Collars and other accessories": { image: "1533738363-b7f9aef128ce", alt: "Grey cat wearing round sunglasses" },
  "Fish food": { image: IMAGES.goldfish, alt: "Orange goldfish on a dark background" },
  "Aquarium accessories": { image: "1520301255226-bf5f144451c1", alt: "Goldfish swimming among aquarium plants" },
  "Fish tanks": { image: SHOP_AQUARIUMS, alt: "Rows of glass fish tanks at Little Paws" },
  "Filters and air pumps": { image: IMAGES.clownfish, alt: "Clownfish swimming in an aquarium" },
  "Decorative aquarium items": { image: "1520301255226-bf5f144451c1", alt: "Aquarium with plants and decorations" },
  "Aquarium maintenance accessories": { image: SHOP_AQUARIUMS, alt: "Maintained glass aquariums with plants" },
  "General pet-care products": { image: IMAGES.hamster, alt: "Hamster holding its paws together" },
  "Feeding accessories": { image: "1548767797-d8c844163c4c", alt: "Guinea pigs eating carrots" },
  "Cleaning accessories": { image: "1444212477490-ca407925329e", alt: "Three puppies sitting on a street" },
  "Everyday pet essentials": { image: "1415369629372-26f2fe60c467", alt: "Person playing with a pet cat" },
};

const EXTRA_CAT_PRODUCTS = ["Drools Real Chicken Adult Cat Dry Food"];

// One entry per product type from the shop's category list. No prices or stock are asserted.
export const PRODUCTS: Product[] = CATEGORIES.flatMap((c) =>
  [...c.items, ...(c.id === "cats" ? EXTRA_CAT_PRODUCTS : [])].map((name) => {
    const pic = PRODUCT_PICS[name] ?? { image: c.image, alt: c.alt };
    return { name, category: c.title, categoryId: c.id, image: pic.image, alt: pic.alt };
  }),
);
