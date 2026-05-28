import { useState, useEffect } from "react";
import { 
  CATEGORIES_QUICK_LINKS, 
  PROMO_BANNERS, 
  PRODUCTS 
} from "./data";
import { Product, CartItem } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { 
  SlidersHorizontal, 
  RotateCcw, 
  LayoutGrid, 
  X, 
  ShoppingBag, 
  Trash2, 
  Heart, 
  Sparkles, 
  BadgeAlert, 
  FilterX
} from "lucide-react";

import Header from "./components/Header";
import BannerSlider from "./components/BannerSlider";
import CategoryQuickRow from "./components/CategoryQuickRow";
import StackedDeckSlider from "./components/StackedDeckSlider";
import ProductCard from "./components/ProductCard";
import QuickViewModal from "./components/QuickViewModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutPage from "./components/CheckoutPage";
import Footer from "./components/Footer";

export default function App() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  
  // App states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLicense, setSelectedLicense] = useState<string>("All");
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>("All");
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<number>(2500);
  const [activeSort, setActiveSort] = useState<string>("Popularity");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Pre-load elements if any exist in local storage for a rich native feel
  useEffect(() => {
    const savedCart = localStorage.getItem("tss_cart_v1");
    const savedWishlist = localStorage.getItem("tss_wishlist_v1");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Save states securely
  const saveCartToStorage = (updated: CartItem[]) => {
    setCart(updated);
    localStorage.setItem("tss_cart_v1", JSON.stringify(updated));
  };

  const saveWishlistToStorage = (updated: Product[]) => {
    setWishlist(updated);
    localStorage.setItem("tss_wishlist_v1", JSON.stringify(updated));
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, size: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    let updatedCart: CartItem[] = [];
    if (existingIndex >= 0) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart = [...cart, { product, selectedSize: size, quantity: 1 }];
    }
    saveCartToStorage(updatedCart);
  };

  const handleUpdateCartQuantity = (productId: string, size: string, change: number) => {
    const updated = cart
      .map((item) => {
        if (item.product.id === productId && item.selectedSize === size) {
          return { ...item, quantity: Math.max(1, item.quantity + change) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    saveCartToStorage(updated);
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    const updated = cart.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    );
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    const isPresent = wishlist.some((item) => item.id === product.id);
    let updated: Product[] = [];
    if (isPresent) {
      updated = wishlist.filter((item) => item.id !== product.id);
      alert(`Removed "${product.name}" from your Wishlist.`);
    } else {
      updated = [...wishlist, product];
      alert(`Added "${product.name}" to your Wishlist!`);
    }
    saveWishlistToStorage(updated);
  };

  // Quick Action triggers from carousels or circular categories
  const handleCtaTrigger = (tagQuery: string) => {
    // Scroll window smoothly down to catalog
    const catalogEl = document.getElementById("catalog-section");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }

    if (tagQuery === "MARVEL") {
      setSelectedLicense("MARVEL COMICS");
      setSelectedCategory("All");
    } else if (tagQuery === "NARUTO") {
      setSelectedLicense("NARUTO SHIPPUDEN");
      setSelectedCategory("All");
    } else if (tagQuery === "Cargo Pants") {
      setSelectedCategory("Cargo Pants");
      setSelectedLicense("All");
    } else {
      setSelectedCategory("All");
      setSelectedLicense("All");
    }
  };

  // Reset Filters Utility
  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedLicense("All");
    setSelectedSizeFilter("All");
    setSelectedColorFilter("All");
    setPriceRange(2500);
    setSearchQuery("");
  };

  // Color Filter Lists and Sizes helper variables
  const UNIQUE_LICENSES = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.officialLicense).filter(Boolean)))];
  const UNIQUE_SIZES = ["All", "S", "M", "L", "XL", "XXL", "30", "32", "34", "36"];
  const UNIQUE_COLORS = ["All", "Black", "White", "Navy", "Purple", "Charcoal", "Burgundy", "Khaki", "Olive Green", "Blue Denim"];

  // FILTERING AND SORTING LOGIC
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query
    const query = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery
      ? true
      : product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.officialLicense && product.officialLicense.toLowerCase().includes(query)) ||
        product.description.toLowerCase().includes(query);

    // 2. Category
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

    // 3. License
    const matchesLicense = selectedLicense === "All" || product.officialLicense === selectedLicense;

    // 4. Size
    const matchesSize = selectedSizeFilter === "All" || product.sizes.includes(selectedSizeFilter);

    // 5. Color
    const matchesColor = selectedColorFilter === "All" || product.colors.includes(selectedColorFilter);

    // 6. Max Price
    const activePrice = product.price;
    const matchesPrice = activePrice <= priceRange;

    return matchesSearch && matchesCategory && matchesLicense && matchesSize && matchesColor && matchesPrice;
  }).sort((a, b) => {
    // Sorting Metrics
    const priceA = a.price;
    const priceB = b.price;

    if (activeSort === "price-low") {
      return priceA - priceB;
    }
    if (activeSort === "price-high") {
      return priceB - priceA;
    }
    // Popularity logic (Rating * count)
    return (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount);
  });

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-red-100 selection:text-brand-red w-full max-w-full overflow-x-hidden">
      
      {/* Dynamic Header Nav */}
      <Header
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSearch={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        allProducts={PRODUCTS}
        onQuickView={setQuickViewProduct}
      />

      {/* Main Promotional Carousel Banners */}
      <BannerSlider 
        banners={PROMO_BANNERS} 
        onCtaClick={handleCtaTrigger} 
      />

      {/* Quick Circle Categories swiper */}
      <CategoryQuickRow
        categories={CATEGORIES_QUICK_LINKS}
        selectedCategoryId={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 3D Stacked Campaigns Section */}
      <StackedDeckSlider />

      {/* Active filters summary block - for rapid clearing */}
      {(selectedCategory !== "All" || selectedLicense !== "All" || selectedSizeFilter !== "All" || selectedColorFilter !== "All" || priceRange < 2500 || searchQuery !== "") && (
        <div className="bg-red-50/40 border-b-2 border-slate-900 py-2.5 px-4 transition-all">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-left">
              <span className="font-black text-slate-900 uppercase tracking-widest text-[10px]">Active Filters:</span>
              
              {selectedCategory !== "All" && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>Category: {selectedCategory}</span>
                  <button onClick={() => setSelectedCategory("All")} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}

              {selectedLicense !== "All" && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>License: {selectedLicense}</span>
                  <button onClick={() => setSelectedLicense("All")} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}

              {selectedSizeFilter !== "All" && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>Size: {selectedSizeFilter}</span>
                  <button onClick={() => setSelectedSizeFilter("All")} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}

              {selectedColorFilter !== "All" && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>Color: {selectedColorFilter}</span>
                  <button onClick={() => setSelectedColorFilter("All")} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}

              {priceRange < 2500 && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>Max Price: ₹{priceRange}</span>
                  <button onClick={() => setPriceRange(2500)} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}

              {searchQuery && (
                <span className="bg-white border-2 border-slate-900 text-brand-red font-black py-1 px-2.5 rounded-none flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase text-[10px] tracking-wider">
                  <span>Search: "{searchQuery}"</span>
                  <button onClick={() => { setSearchQuery(""); }} className="hover:text-black font-black font-mono ml-1">×</button>
                </span>
              )}
            </div>

            <button
              onClick={handleResetFilters}
              className="text-slate-800 hover:text-brand-red font-black underline cursor-pointer uppercase tracking-widest text-[11px] flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      )}

      {/* Main product showcase section */}
      <main id="catalog-section" className="flex-1 bg-white py-8 max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Desktop Left-Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0 text-left border-r-2 border-slate-900 pr-6 space-y-6">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
              <span className="text-slate-900 font-black tracking-widest text-sm uppercase flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-red" />
                FILTERS
              </span>
              <button 
                onClick={handleResetFilters}
                className="text-[10px] text-slate-500 hover:text-brand-red font-black tracking-widest uppercase transition-colors"
                title="Reset active elements"
              >
                CLEAR ALL
              </button>
            </div>

            {/* Filter Category Block */}
            <div className="space-y-2">
              <h4 className="text-[10.5px] bg-slate-900 text-white font-black tracking-widest uppercase py-1 px-2 italic border border-slate-900">CATALOG DIVISION</h4>
              <div className="space-y-1">
                {["All", "Oversized T-Shirts", "Classic T-Shirts", "Cargo Pants", "Casual Shirts"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left font-black text-xs py-1.5 px-2 rounded-none transition-colors uppercase tracking-tight ${
                      selectedCategory === cat
                        ? "bg-brand-red text-white"
                        : "text-slate-700 hover:bg-gray-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter License Block */}
            <div className="space-y-2 border-t-2 border-slate-900 pt-4 bg-white">
              <h4 className="text-[10.5px] bg-slate-900 text-white font-black tracking-widest uppercase py-1 px-2 italic border border-slate-900">POP COLLABORATIONS</h4>
              <div className="space-y-1 pt-1 max-h-[180px] overflow-y-auto no-scrollbar">
                {UNIQUE_LICENSES.map((lic) => (
                  <button
                    key={lic}
                    onClick={() => setSelectedLicense(lic)}
                    className={`block w-full text-left font-black text-xs py-1.5 px-2.5 rounded-none uppercase tracking-tight transition-colors truncate ${
                      selectedLicense === lic
                        ? "bg-brand-red text-white"
                        : "text-slate-700 hover:bg-gray-100"
                    }`}
                  >
                    {lic === "All" ? "All Co-Labs" : lic}
                  </button>
                ))}
              </div>
            </div>

            {/* Size checklist */}
            <div className="space-y-2 border-t-2 border-slate-900 pt-4 bg-white">
              <h4 className="text-[10.5px] bg-slate-900 text-white font-black tracking-widest uppercase py-1 px-2 italic border border-slate-900 font-sans">GARMENT SIZE FILTER</h4>
              <div className="grid grid-cols-4 gap-1.5 pt-1.5">
                {UNIQUE_SIZES.map((size) => {
                  const isActive = selectedSizeFilter === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSizeFilter(size)}
                      className={`py-1.5 text-[11px] font-black rounded-none border-2 text-center transition-all ${
                        isActive
                          ? "bg-slate-900 text-white border-slate-900 shadow"
                          : "bg-white text-slate-800 hover:bg-gray-100 border-slate-900"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color swatches checklist */}
            <div className="space-y-2 border-t-2 border-slate-900 pt-4 bg-white">
              <h4 className="text-[10.5px] bg-slate-900 text-white font-black tracking-widest uppercase py-1 px-2 italic border border-slate-900">FILTER BY COLOR</h4>
              <div className="space-y-1 pt-1 max-h-[160px] overflow-y-auto no-scrollbar">
                {UNIQUE_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColorFilter(color)}
                    className={`block w-full text-left font-black text-xs py-1.5 px-2.5 rounded-none uppercase tracking-tight transition-colors ${
                      selectedColorFilter === color
                        ? "bg-brand-red text-white font-black"
                        : "text-slate-700 hover:bg-gray-100"
                    }`}
                  >
                    {color === "All" ? "All Colors" : color}
                  </button>
                ))}
              </div>
            </div>

            {/* Maximum Price Range bar slide */}
            <div className="space-y-3.5 border-t border-gray-100 pt-4.5">
              <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-wider">
                <span>MAX BUDG PRICE</span>
                <span className="text-brand-red font-mono font-bold">₹{priceRange}</span>
              </div>
              <input
                type="range"
                min={400}
                max={2500}
                step={100}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-brand-red cursor-pointer bg-gray-200 h-1.5 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono font-semibold">
                <span>₹400</span>
                <span>₹2500</span>
              </div>
            </div>

          </aside>

          {/* Right Section Catalog grid area */}
          <section className="flex-1">
            {/* Sorting controls and info count */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-4 mb-6 gap-3 text-left">
              <div>
                <p className="text-xs text-gray-500 font-medium">
                  Showing <span className="text-gray-900 font-extrabold">{filteredProducts.length}</span> signature products on TSS Men
                </p>
              </div>

              {/* Sorting triggers */}
              <div className="flex items-center gap-3.5 justify-between sm:justify-end">
                {/* Mobile Filter Trigger Button */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden bg-gray-150 hover:bg-gray-200 text-gray-900 self-start px-3.5 py-2.5 rounded-xl text-xs font-black tracking-widest uppercase flex items-center gap-2 cursor-pointer border border-gray-250 transition-all active:scale-95"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-brand-red" />
                  <span>Filters</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider whitespace-nowrap">Sort By:</span>
                  <select
                    value={activeSort}
                    onChange={(e) => setActiveSort(e.target.value)}
                    className="border border-gray-200 rounded-lg text-xs bg-white py-1.5 px-3 font-semibold focus:outline-none focus:ring-1 focus:ring-brand-red cursor-pointer hover:bg-gray-50"
                  >
                    <option value="Popularity">Popularity & Rating</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products grid mapping */}
            {filteredProducts.length === 0 ? (
              <div className="py-24 text-center border border-gray-100 rounded-2xl bg-gray-50 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-red-50 text-brand-red flex items-center justify-center mb-4">
                  <FilterX className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-widest">No Products Found</h3>
                <p className="text-xs text-gray-500 max-w-sm mt-1 mb-6 leading-snug">
                  We don't have matching pop-culture coordinates in these filters. Try modifying your selected categories, sizes, or price metrics.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-brand-red hover:bg-brand-red-dark text-white text-xs font-black uppercase px-6 py-3 rounded-xl tracking-widest transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restore Catalog Defaults</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some((item) => item.id === prod.id)}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </section>

        </div>
      </main>

      {/* FOOTER BAR */}
      <Footer />

      {/* DETAILED QUICKVIEW MODAL OVERLAYS */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setIsCartOpen(true)}
        onCheckout={() => {
          setQuickViewProduct(null);
          setIsCheckoutOpen(true);
        }}
      />

      {/* SIDEBAR CART VISUAL DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* FULL SCREEN SECURE CHECKOUT */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutPage
            cart={cart}
            onClose={() => setIsCheckoutOpen(false)}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR WISHLIST DRAWER - mimicking the Cart drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-white flex flex-col shadow-2xl relative"
              >
                <div className="p-4 border-b border-gray-150 flex items-center justify-between bg-zinc-950 text-white">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-brand-red fill-brand-red" />
                    <h2 className="text-base font-extrabold tracking-tight uppercase">My Wishlist ({wishlist.length})</h2>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="p-1 hover:bg-neutral-800 rounded-full transition-colors text-gray-400 hover:text-white"
                  >
                    <X className="w-5.5 h-5.5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                  {wishlist.length === 0 ? (
                    <div className="py-24 text-center flex flex-col justify-center items-center">
                      <div className="w-16 h-16 rounded-full bg-red-50 text-brand-red flex items-center justify-center mb-4">
                        <Heart className="w-8 h-8 text-brand-red fill-brand-red" />
                      </div>
                      <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">Empty Wishlist</h3>
                      <p className="text-xs text-gray-500 max-w-xs mt-1 text-center">
                        Your favorites list is currently empty. Tap the Heart icons on any of the products to add them to your wishlist.
                      </p>
                      <button
                        onClick={() => setIsWishlistOpen(false)}
                        className="mt-6 bg-black text-amber-300 font-extrabold py-2.5 px-6 rounded-lg text-xs tracking-wider uppercase"
                      >
                        Keep Browsing
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3.5 text-left">
                      {wishlist.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-3.5 flex gap-3 relative hover:shadow-sm">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-18 object-cover rounded-lg bg-gray-50 border border-gray-100 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <span className="block text-[9px] font-black text-brand-red uppercase tracking-wider">
                                {item.officialLicense || "OFFICIAL MERCH"}
                              </span>
                              <h4 className="text-xs font-bold text-gray-800 truncate leading-tight mt-0.5">{item.name}</h4>
                              <p className="text-[10px] text-gray-400 font-medium leading-none uppercase mt-0.5">{item.category}</p>
                            </div>
                            <div className="flex gap-2 mt-2">
                              <button
                                onClick={() => {
                                  setQuickViewProduct(item);
                                  setIsWishlistOpen(false);
                                }}
                                className="text-[10.5px] font-extrabold text-brand-red underline hover:text-brand-red-dark"
                              >
                                View Details
                              </button>
                              <span className="text-gray-300">|</span>
                              <button
                                onClick={() => handleToggleWishlist(item)}
                                className="text-[10.5px] font-extrabold text-gray-400 hover:text-red-500"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="block text-xs font-extrabold text-gray-950">₹{item.price}</span>
                            <span className="block text-[9px] text-gray-400 line-through">₹{item.originalPrice}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE FULLSCREEN FILTERS OVERLAY DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full max-w-sm bg-white flex flex-col shadow-2xl relative z-10"
            >
              {/* Header */}
              <div className="p-4 border-b border-gray-150 flex items-center justify-between bg-gray-50 text-left">
                <span className="text-gray-900 font-extrabold text-sm uppercase flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-red" />
                  MOBILE STORE FILTERS
                </span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 hover:text-gray-950"
                >
                  <X className="w-5.5 h-5.5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6 text-left no-scrollbar">
                
                {/* Catalog categories list */}
                <div className="space-y-2">
                  <h4 className="text-[10px] text-gray-900 font-black tracking-widest uppercase">Division Category</h4>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {["All", "Oversized T-Shirts", "Classic T-Shirts", "Cargo Pants", "Casual Shirts"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left font-bold text-xs py-2 px-3 rounded-lg border transition-colors truncate ${
                          selectedCategory === cat
                            ? "bg-red-50 text-brand-red border-brand-red"
                            : "bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Licenses */}
                <div className="space-y-2 border-t border-gray-100 pt-5">
                  <h4 className="text-[10px] text-gray-900 font-black tracking-widest uppercase animate-pulse text-brand-red">Active Co-Labs</h4>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {UNIQUE_LICENSES.map((lic) => (
                      <button
                        key={lic}
                        onClick={() => setSelectedLicense(lic)}
                        className={`text-left font-semibold text-xs py-2 px-3 rounded-lg border transition-colors truncate ${
                          selectedLicense === lic
                            ? "bg-red-50 text-brand-red border-red-300"
                            : "bg-white text-gray-650 border-gray-200"
                        }`}
                      >
                        {lic === "All" ? "All Co-Labs" : lic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="space-y-2 border-t border-gray-100 pt-5">
                  <h4 className="text-[10px] text-gray-900 font-black tracking-widest uppercase text-gray-700">Garment Sizes</h4>
                  <div className="grid grid-cols-5 gap-1.5 pt-1">
                    {UNIQUE_SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSizeFilter(size)}
                        className={`py-2 text-xs font-extrabold rounded-lg border transition-colors ${
                          selectedSizeFilter === size
                            ? "bg-brand-red text-white border-brand-red"
                            : "bg-white text-gray-650"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="space-y-2 border-t border-gray-100 pt-5">
                  <h4 className="text-[10px] text-gray-900 font-black tracking-widest uppercase">Color Families</h4>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {UNIQUE_COLORS.map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColorFilter(col)}
                        className={`text-left font-bold text-xs py-2 px-3 rounded-lg border transition-colors truncate ${
                          selectedColorFilter === col
                            ? "bg-red-50 text-brand-red border-red-300"
                            : "bg-white text-gray-650 hover:bg-gray-50"
                        }`}
                      >
                        {col === "All" ? "All Colors" : col}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price slide */}
                <div className="space-y-2.5 border-t border-gray-100 pt-5 mb-14">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                    <span>Max Budg Price Filter:</span>
                    <span className="text-brand-red font-mono font-bold text-xs">₹{priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={2500}
                    step={100}
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-brand-red cursor-pointer bg-gray-200 h-1.5 rounded-lg"
                  />
                </div>

              </div>

              {/* Bottom Apply Buttons */}
              <div className="p-4 border-t border-gray-150 bg-gray-50 flex gap-2 w-full">
                <button
                  onClick={handleResetFilters}
                  className="w-1/3 bg-white hover:bg-gray-100 text-gray-700 font-extrabold text-[11px] py-3 rounded-xl border border-gray-300 uppercase tracking-wider"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-2/3 bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-[11px] py-3 rounded-xl uppercase tracking-wider shadow-md"
                >
                  Apply {filteredProducts.length} Fits
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
