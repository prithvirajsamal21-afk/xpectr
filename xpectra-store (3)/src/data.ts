import { Product, CategoryQuickLink, PromoBanner } from "./types";

export const CATEGORIES_QUICK_LINKS: CategoryQuickLink[] = [
  {
    id: "oversized-t-shirts",
    name: "Oversized Tees",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=200&q=80",
    tag: "Trending"
  },
  {
    id: "classic-t-shirts",
    name: "Classic Fits",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=200&q=80",
    tag: "Comfort"
  },
  {
    id: "cargo-pants",
    name: "Cargo Pants",
    image: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=200&q=80",
    tag: "Heavy Utility"
  },
  {
    id: "casual-shirts",
    name: "Casual Shirts",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=200&q=80"
  }
];

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: "banner-1",
    title: "THE ANIME REVELATION",
    subtitle: "Kakashi Hatake & Sasuke Uchiha Oversized Drops Are Now Live",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=85",
    btnText: "SHOP NARUTO CO-LAB",
    badge: "COLLECTION LIVE",
    bgGradient: "from-amber-950 via-zinc-900 to-stone-950"
  },
  {
    id: "banner-2",
    title: "MARVEL MULTIVERSE",
    subtitle: "Aesthetic Spider-Man, Venom, and Doctor Strange Premium Heavyweights",
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=1200&q=85",
    btnText: "EXPLORE ENDGAME",
    badge: "OFFICIAL EXCLUSIVE",
    bgGradient: "from-red-950 via-slate-900 to-black"
  },
  {
    id: "banner-3",
    title: "THE CARGO REVOLUTION",
    subtitle: "10-Pocket Heavyweight Cotton-Twill Cargoes for Ultimate Movement",
    image: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=1200&q=85",
    btnText: "GRAB YOUR FIT",
    badge: "BESTSELLER STATUS",
    bgGradient: "from-stone-900 via-neutral-900 to-slate-950"
  }
];

export const PRODUCTS: Product[] = [
  // 1. Naruto Kakashi
  {
    id: "prod-naruto-kakashi",
    name: "Naruto: Kakashi Purple Lightning",
    category: "Oversized T-Shirts",
    officialLicense: "NARUTO SHIPPUDEN",
    licenseBadgeColor: "bg-orange-100 text-orange-800 border-orange-200",
    price: 899,
    originalPrice: 1299,
    memberPrice: 699,
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Purple", "Black"],
    colorHexes: { "Purple": "#7c3aed", "Black": "#18181b" },
    rating: 4.8,
    reviewsCount: 342,
    tag: "BESTSELLER",
    description: "Keep your style stealthy with our official Kakashi Hatake Purple Lightning Oversized T-shirt. Designed with ultra-soft 100% combed cotton, heavyweight 240 GSM breathable fabric. Features a premium back graphic of Kakashi executing his lightning blade."
  },
  // 2. Spider-Man Web Slinger
  {
    id: "prod-spidey-sling",
    name: "Spider-Man: Retro Web Slinger",
    category: "Oversized T-Shirts",
    officialLicense: "MARVEL COMICS",
    licenseBadgeColor: "bg-red-100 text-red-800 border-red-200",
    price: 849,
    originalPrice: 1199,
    memberPrice: 649,
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "White"],
    colorHexes: { "Navy": "#1e3a8a", "White": "#f4f4f5" },
    rating: 4.9,
    reviewsCount: 512,
    tag: "NEW LAUNCH",
    description: "Swing into retro action with our official Marvel Spider-Man Oversized Tee. 100% premium cotton, drop shoulder fit, and double needle stitching for high resilience. Dynamic vintage comic-book style front print."
  },
  // 3. Batman Guardian
  {
    id: "prod-batman-guardian",
    name: "Batman: Dark Knight Guardian",
    category: "Classic T-Shirts",
    officialLicense: "DC COMICS",
    licenseBadgeColor: "bg-yellow-100 text-yellow-800 border-yellow-200",
    price: 699,
    originalPrice: 999,
    memberPrice: 499,
    images: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503341380353-903399479870?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Dark Gray"],
    colorHexes: { "Black": "#09090b", "Dark Gray": "#4b5563" },
    rating: 4.7,
    reviewsCount: 228,
    tag: "MEMBER CHANGER",
    description: "The hero Gotham deserves. Official Batman DC Comics classic crewneck tee features a stealthy screen-print of Bat-insignia across the chest, tailored for standard premium fit in super-combed cotton."
  },
  // 5. Classic Cargo Khaki
  {
    id: "prod-utility-cargo-khaki",
    name: "Tough-Twill 8-Pocket Cargoes",
    category: "Cargo Pants",
    officialLicense: "XPECTRA UTILITY",
    licenseBadgeColor: "bg-green-100 text-green-800 border-green-200",
    price: 1799,
    originalPrice: 2499,
    memberPrice: 1399,
    images: [
      "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Khaki", "Olive Green"],
    colorHexes: { "Khaki": "#d6c1a5", "Olive Green": "#3f6212" },
    rating: 4.6,
    reviewsCount: 201,
    tag: "BESTSELLER",
    description: "Designed for rugged urban exploration. Heavy cotton-twill elastane stretch material, reinforcement stitching, secure dual back-pockets, and easy-access oversized side utility flaps."
  },
  // 6. Jujutsu Gojo
  {
    id: "prod-jjk-gojo",
    name: "Jujutsu Kaisen: Infinite Void Gojo",
    category: "Oversized T-Shirts",
    officialLicense: "JUJUTSU KAISEN",
    licenseBadgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    price: 899,
    originalPrice: 1299,
    memberPrice: 699,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White"],
    colorHexes: { "Black": "#09090b", "White": "#f4f4f5" },
    rating: 4.9,
    reviewsCount: 443,
    tag: "TRENDING OVERSIZED",
    description: "Enter Gojo Satoru's Domain Expansion: Infinite Void with our officially licensed heavy-knit oversized fit tee. Minimalistic front emblem backed by a massive eye-catching color canvas print on the back."
  },
  // 7. Premium White Casual Shirt
  {
    id: "prod-casual-linen-white",
    name: "Breeze: Pure White Crêpe Linen Shirt",
    category: "Casual Shirts",
    officialLicense: "XPECTRA PREMIUM",
    licenseBadgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    price: 1199,
    originalPrice: 1699,
    memberPrice: 899,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620012253295-c05cb1e74008?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Beige"],
    colorHexes: { "White": "#ffffff", "Beige": "#f5f5dc" },
    rating: 4.5,
    reviewsCount: 155,
    tag: "SUNDAY CLUB",
    description: "Look cool instantly. Features specialized Cuban camp collar structure, lightweight breathable pre-shrunk cotton-linen blend fabric, and loose fit suitable for summer evenings."
  },
  // 8. Iron Man Supima Sport
  {
    id: "prod-iron-supima",
    name: "Iron Man: Arc Reactor Supima Polo",
    category: "Classic T-Shirts",
    officialLicense: "MARVEL COMICS",
    licenseBadgeColor: "bg-red-100 text-red-800 border-red-200",
    price: 999,
    originalPrice: 1499,
    memberPrice: 799,
    images: [
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Red", "Charcoal"],
    colorHexes: { "Red": "#dc2626", "Charcoal": "#27272a" },
    rating: 4.8,
    reviewsCount: 112,
    tag: "SUPIMA EXCLUSIVE",
    description: "Made from World's Finest Supima Cotton with high luster and twice the fibers durability. Clean, classy knit collar with a subtle glowing Arc Reactor embroidered crest on left-breast."
  },
  // 9. One Piece Straw Hat
  {
    id: "prod-onepiece-strawhat",
    name: "One Piece: Toon Gear 5",
    category: "Oversized T-Shirts",
    officialLicense: "ONE PIECE",
    licenseBadgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    price: 899,
    originalPrice: 1299,
    memberPrice: 699,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Charcoal"],
    colorHexes: { "White": "#f4f4f5", "Charcoal": "#27272a" },
    rating: 4.9,
    reviewsCount: 618,
    tag: "HOT LAUNCH",
    description: "Ascend to peak godhood in gear 5! Featuring Monkey D. Luffy fully animated design spanning the back. Tailored with custom premium combed-cotton heavy silhouette."
  },
  // 10. Star Wars Sith
  {
    id: "prod-starwars-sith",
    name: "Star Wars: Darth Vader Retro",
    category: "Classic T-Shirts",
    officialLicense: "STAR WARS",
    licenseBadgeColor: "bg-slate-200 text-slate-800 border-slate-300",
    price: 649,
    originalPrice: 899,
    memberPrice: 449,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Black"],
    colorHexes: { "Charcoal": "#3f3f46", "Black": "#09090b" },
    rating: 4.7,
    reviewsCount: 88,
    tag: "RETRO DROP",
    description: "Join the Dark Side. Vintage poster print of Sith Lord Darth Vader on ultra comfortable classic fit jersey, pigment-dyed for a washed look."
  },
  // 11. Cargo Jogger Stealth Black
  {
    id: "prod-cargo-jogger-black",
    name: "Urban Stealth Cargo Joggers",
    category: "Cargo Pants",
    officialLicense: "XPECTRA COMFORT",
    licenseBadgeColor: "bg-zinc-200 text-zinc-800 border-zinc-300",
    price: 1699,
    originalPrice: 2299,
    memberPrice: 1299,
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Black", "Charcoal"],
    colorHexes: { "Black": "#18181b", "Charcoal": "#3f3f46" },
    rating: 4.8,
    reviewsCount: 374,
    tag: "CO-ORD SPECIAL",
    description: "The peak of active leisure. Combining elasticized ribbed ankles with classic multi-pocket cargo storage, perfect for sneakers matching outfits."
  },
  // 12. Denim Button Down Overshirt
  {
    id: "prod-denim-overshirt",
    name: "Indigo Heavy-Wash Denim Overshirt",
    category: "Casual Shirts",
    officialLicense: "XPECTRA EST. 13",
    licenseBadgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    price: 1499,
    originalPrice: 1999,
    memberPrice: 1099,
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Blue Denim", "Black Denim"],
    colorHexes: { "Blue Denim": "#3b82f6", "Black Denim": "#27272a" },
    rating: 4.4,
    reviewsCount: 92,
    tag: "RETRO RUSTIC",
    description: "12oz Premium heavy cotton denim fabrication with industrial silver rivets, dual button flaps, and pre-washed vintage gradient fading effect."
  }
];
