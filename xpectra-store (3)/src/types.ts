export interface Product {
  id: string;
  name: string;
  officialLicense?: string; // e.g. "MARVEL", "DC COMICS", "NARUTO", "HARRY POTTER", "DISNEY", "STAR WARS"
  licenseBadgeColor?: string; // e.g. bg-blue-100 or custom gradient
  category: string; // e.g. "Oversized T-Shirts", "Classic T-Shirts", "Cargo Pants", "Casual Shirts", "Hoodies & Sweatshirts"
  price: number;
  originalPrice: number;
  memberPrice: number;
  images: string[]; // [Primary image, Secondary image / hover]
  sizes: string[]; // ['S', 'M', 'L', 'XL', 'XXL']
  colors: string[]; // e.g. ['Black', 'Blue', 'Green']
  colorHexes: { [colorName: string]: string }; // e.g. { 'Black': '#000000', 'Navy': '#1e3a8a' }
  rating: number;
  reviewsCount: number;
  tag?: string; // e.g. "BESTSELLER", "NEW LAUNCH", "LIMITED EDITION"
  description: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface CategoryQuickLink {
  id: string;
  name: string;
  image: string;
  tag?: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  btnText: string;
  badge: string;
  bgGradient: string;
}
