/**
 * Central content/data source for the Zema landing page.
 * All photos are free stock images served from Pexels (verified URLs).
 * `px(id, w)` builds a CDN URL with on-the-fly resizing/compression.
 */
const px = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/* ---------------- Navigation ---------------- */
export const NAV_LINKS = [
  { label: "Shop", href: "/" },
  { label: "Our Story", href: "/" },
  { label: "Category", href: "/" },
  { label: "Contact", href: "/" },
  { label: "Resources", href: "/" },
];

/* ---------------- Hero ---------------- */
export const HERO = {
  kicker: "New Arrivals Await You",
  title: "Exclusive Collections Just for You",
  cta: "View Collection",
  image: px(13924051, 1600), // close-up of layered gold necklaces
};

/* ---------------- Best sellers ---------------- */
export const BEST_SELLERS = [
  { id: 1, name: "Lustrous Diamond Ring",      price: 906.0,  image: px(230290) },
  { id: 2, name: "Crystal Cascade Bracelet",   price: 592.0,  image: px(14509641) },
  { id: 3, name: "Radiant Ruby Chandeliers",   price: 795.0,  image: px(32989030) },
  { id: 4, name: "Twilight Sapphire Necklace", price: 878.0,  image: px(4735885) },
];

/* ---------------- Discover / about strip ---------------- */
export const DISCOVER = {
  title: "Find something new in every Zema collection",
  text: "We are passionate about modern and stylish jewelry. We specialize in offering a curated selection of modern and stylish pieces that reflect timeless elegance.",
  cta: "About Us",
  imageLeft: px(34809943),  // stylish rings on hands
  imageRight: px(6243548),  // model wearing necklaces
};

export const STATS = [
  { value: "10k+", label: "Over 1,000 unique jewelry pieces" },
  { value: "40+",  label: "Talented artisans & designers" },
];

/* ---------------- Trusted partners ---------------- */
export const PARTNERS = ["Lightbox", "FeatherDev", "Acme Corp", "CloudWatch", "Capsule"];

/* ---------------- Categories ---------------- */
export const CATEGORIES = [
  { id: 1, name: "Bracelets", image: px(28933801) },
  { id: 2, name: "Earrings",  image: px(34501351) },
  { id: 3, name: "Necklaces", image: px(10862233) },
  { id: 4, name: "Rings",     image: px(1927260) },
];

/* ---------------- Wide promo banners ---------------- */
export const PROMOS = [
  {
    id: 1,
    kicker: "Confidence in Every Piece",
    title: "Experience Zema Modern Luxury Jewelry",
    cta: "View Collection",
    image: px(15925159, 1200),
  },
  {
    id: 2,
    kicker: "Where Beauty Meets Design",
    title: "Curating Excellence Jewelry Design",
    cta: "View Collection",
    image: px(8003772, 1200),
  },
];

/* ---------------- Latest products ---------------- */
export const LATEST_PRODUCTS = [
  { id: 1, name: "Amethyst Dragonfly Brooch",  price: 493.78, image: px(33737462) },
  { id: 2, name: "Classic Zirconia Elegance",  price: 355.9,  image: px(722905) },
  { id: 3, name: "Eternal Elegance Bracelet",  price: 462.16, image: px(34399115) },
  { id: 4, name: "Classic Solitaire Earrings", price: 228.9,  image: px(9428779) },
  { id: 5, name: "Rose Gold Infinity Necklace", price: 393.0, oldPrice: 445.0, image: px(29080968) },
  { id: 6, name: "Ankle Heartbeat Anklet",     price: 482.29, image: px(10341191) },
  { id: 7, name: "Twilight Maya Locket",       price: 519.0,  image: px(1927266) },
  { id: 8, name: "Golden Teardrop Pendant",    price: 528.0,  oldPrice: 580.0, image: px(8776984) },
];

/* ---------------- Testimonial ---------------- */
export const TESTIMONIAL = {
  heading: "Incredible customer support!",
  quote:
    "Beautiful craftsmanship and quality delivery. I ordered a bracelet from Zema, and I was impressed by the craftsmanship and attention to detail. The bracelet arrived on time, and it looked even better in person.",
  author: "Kristin Watson",
  location: "California, USA",
  image: px(21787515, 1000), // woman in white shirt wearing jewelry
};

/* ---------------- Service features ---------------- */
export const FEATURES = [
  { id: 1, icon: "shipping", title: "Free Shipping",    text: "You will love at great low prices" },
  { id: 2, icon: "payment",  title: "Flexible Payment", text: "Pay with multiple credit cards" },
  { id: 3, icon: "delivery", title: "Fast Delivery",    text: "Experience the joy of fast shipping" },
  { id: 4, icon: "support",  title: "Premium Support",  text: "Outstanding premium support" },
];

/* ---------------- Blog articles ---------------- */
export const ARTICLES = [
  { id: 1, title: "How to maintain and care for your jewelry",   date: "Jul 2, 2026", image: px(10082804) },
  { id: 2, title: "Choose the perfect gemstones for yourself",   date: "Jul 5, 2026", image: px(8396318) },
  { id: 3, title: "Art of layered necklace looks with style tips", date: "Jul 8, 2026", image: px(20601213) },
];

/* ---------------- Store info ---------------- */
export const STORE = {
  title: "Our Store",
  address: "4391 Elgin St. Celina, Delaware 10299",
  email: "info@example.com",
  phone: "+(482) 540-4040",
  cta: "Visit Store",
  image: px(37401987, 1400), // craftsman arranging jewelry displays in store
};

/* ---------------- Instagram-style gallery ---------------- */
export const GALLERY = [
  px(7514818, 500),
  px(9645737, 500),
  px(5500088, 500),
  px(12526431, 500),
  px(66354, 500),
  px(15785528, 500),
  px(8841386, 500),
  px(6924156, 500),
];

/* ---------------- Footer ---------------- */
export const FOOTER_LINKS = {
  Pages: ["About us", "Categories", "Blog", "Shop", "Reviews"],
  Resources: ["FAQ", "Blog", "Style Guide", "Error 404", "Coming Soon"],
  Utilities: ["Changelog", "Licensing", "Privacy Policy", "Return Policy", "Terms & Conditions"],
};
