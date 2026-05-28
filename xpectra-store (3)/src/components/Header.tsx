import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, User, Sparkles, X, Gift, Check, Flame, Menu } from "lucide-react";
import { Product, CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";
import LeftMenuDrawer from "./LeftMenuDrawer";

interface HeaderProps {
  cart: CartItem[];
  wishlist: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSearch: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  allProducts: Product[];
  onQuickView: (product: Product) => void;
}

export default function Header({
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  onSearch,
  selectedCategory,
  onSelectCategory,
  allProducts,
  onQuickView
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(false);

  // Monitor scroll for compact header behavior
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter recommendations based on query
  const searchResults = searchQuery.trim()
    ? allProducts.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.officialLicense && p.officialLicense.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    onSearch(val);
    setShowSearchDropdown(val.trim().length > 0);
  };

  const selectSearchResult = (product: Product) => {
    onQuickView(product);
    setShowSearchDropdown(false);
    setSearchQuery("");
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white transition-shadow duration-300">
      {/* Main Header Area */}
      <div className={`border-b-2 border-slate-900 px-2.5 sm:px-4 lg:px-8 py-3 transition-all duration-300 ${scrolled ? "py-2 shadow-md bg-white/95 backdrop-blur-md" : "py-3 bg-white"}`}>
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-1 sm:gap-3.5 w-full">
          
          {/* Custom Left Menu Trigger Button (Replaces XPECTRA DIVISION) */}
          <div className="flex flex-1 items-center justify-start">
            <button
              onClick={() => setIsLeftMenuOpen(true)}
              className="p-1.5 sm:p-2 text-slate-900 hover:text-brand-red hover:bg-slate-100 transition-all duration-200 rounded-full active:scale-90 flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 cursor-pointer"
              title="Open Store Menu"
            >
              <Menu className="w-5 h-5 text-slate-900" />
            </button>
          </div>

          {/* Centered Futuristic XPECTRA Logo */}
          <div 
            className="flex items-center justify-center cursor-pointer hover:scale-102 transition-transform duration-200 py-1 select-none"
            onClick={() => { onSearch(""); onSelectCategory("All"); setSearchQuery(""); }}
            title="Reset Store Catalog"
          >
            <svg viewBox="0 0 280 80" style={{ height: "45px", width: "135px" }} className="text-slate-900 hover:text-brand-red transition-colors duration-200" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Crossed Wing Blades */}
              <g transform="translate(0, 0)">
                {/* Sweep Blade 1 */}
                <path d="M 105 12 C 115 15, 125 28, 140 36 C 150 42, 160 50, 165 54 L 157 55 C 147 51, 137 42, 125 35 C 115 28, 105 18, 97 13 Z" fill="currentColor" />
                {/* Sweep Blade 2 */}
                <path d="M 175 12 C 165 15, 155 28, 140 36 C 130 42, 120 50, 115 54 L 123 55 C 133 51, 143 42, 155 35 C 165 28, 175 18, 183 13 Z" fill="currentColor" />
                {/* Side wing horns */}
                <path d="M 124 30 L 112 28 C 114 31, 117 34, 126 38 Z" fill="currentColor" />
                <path d="M 156 30 L 168 28 C 166 31, 163 34, 154 38 Z" fill="currentColor" />
                {/* Center Core Emblem */}
                <polygon points="140,28 145,35 140,42 135,35" fill="currentColor" />
              </g>
              {/* Specialized Sci-Fi text with stylized gaps */}
              <text x="140" y="70" fill="currentColor" fontFamily="'Space Grotesk', sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.28em" textAnchor="middle" className="uppercase italic">XPECTRA</text>
            </svg>
          </div>

          {/* Controls with Search Icon & Action Buttons */}
          <div className="flex items-center justify-end gap-1 sm:gap-2.5 flex-1 w-full md:w-auto">
            
            {/* Toggleable Search Bar */}
            <div className="relative flex items-center">
              <AnimatePresence initial={false}>
                {isSearchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: typeof window !== "undefined" && window.innerWidth < 480 ? 110 : 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="relative overflow-visible mr-1.5 sm:mr-2 origin-right"
                  >
                    <input
                      type="text"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onFocus={() => { if (searchQuery.trim().length > 0) setShowSearchDropdown(true); }}
                      autoFocus
                      className="w-full bg-slate-100 border border-slate-200 text-xs pl-8 pr-7 py-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-red/30 transition-all font-black tracking-tight h-8 sm:h-9 uppercase text-slate-900"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    {searchQuery && (
                      <button
                        onClick={() => { setSearchQuery(""); onSearch(""); setShowSearchDropdown(false); }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 bg-slate-200 hover:bg-slate-300 rounded-full transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3 text-slate-700" />
                      </button>
                    )}

                    {/* Compact Dropdown Suggestions */}
                    <AnimatePresence>
                      {showSearchDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50 w-[240px] max-h-[350px] overflow-y-auto"
                        >
                          <div className="p-2.5 bg-slate-900 text-white font-black text-[10px] tracking-wider uppercase flex justify-between items-center">
                            <span>MATCHES ({searchResults.length})</span>
                            <button onClick={() => setShowSearchDropdown(false)} className="text-amber-400 hover:text-white text-[10px] font-black uppercase tracking-widest cursor-pointer">Close</button>
                          </div>
                          {searchResults.length > 0 ? (
                            <div className="divide-y divide-slate-100">
                              {searchResults.slice(0, 5).map((product) => (
                                <div
                                  key={product.id}
                                  onClick={() => selectSearchResult(product)}
                                  className="p-2 flex items-center gap-2.5 hover:bg-red-50 cursor-pointer transition-colors"
                                >
                                  <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    referrerPolicy="no-referrer"
                                    className="w-8 h-8 object-cover rounded-md border border-slate-200 bg-gray-50 flex-shrink-0"
                                  />
                                  <div className="flex-1 text-left min-w-0">
                                    {product.officialLicense && (
                                      <span className="block text-[8px] font-black tracking-wider text-brand-red uppercase">
                                        {product.officialLicense}
                                      </span>
                                    )}
                                    <p className="text-[10px] font-black text-slate-900 truncate leading-tight uppercase">{product.name}</p>
                                    <span className="text-[9px] text-slate-500 font-mono uppercase">{product.category}</span>
                                  </div>
                                  <div className="text-right flex-shrink-0">
                                    <span className="block text-[10px] font-black text-slate-900">₹{product.price}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="p-4 text-center">
                              <p className="text-[10px] text-slate-500 font-black uppercase">No results for "{searchQuery}"</p>
                              <p className="text-[8px] text-slate-400 mt-0.5 uppercase font-bold">Try Marvel, Naruto, DC, or Cargoes</p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Search Toggle Button */}
              <button
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  if (isSearchOpen) {
                    setSearchQuery("");
                    onSearch("");
                    setShowSearchDropdown(false);
                  }
                }}
                className={`p-1.5 sm:p-2 text-slate-900 hover:text-brand-red hover:bg-slate-100 transition-all rounded-full active:scale-95 duration-100 relative h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center cursor-pointer ${isSearchOpen ? 'bg-slate-100' : ''}`}
                aria-label={isSearchOpen ? "Close Search" : "Open Search"}
              >
                {isSearchOpen ? <X className="w-5 h-5 text-slate-900" /> : <Search className="w-5 h-5 text-slate-900" />}
              </button>
            </div>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="p-1.5 sm:p-2 text-slate-900 hover:text-brand-red hover:bg-slate-100 transition-all rounded-full active:scale-95 duration-100 relative h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center cursor-pointer"
              aria-label="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-brand-red text-brand-red animate-pulse" : ""}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-brand-red text-white text-[8.5px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-lg">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button with spring scale */}
            <button
              onClick={onOpenCart}
              className="p-1.5 sm:p-2 text-slate-900 hover:text-brand-red hover:bg-slate-100 transition-all rounded-full active:scale-95 duration-100 relative h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center cursor-pointer"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0.5 right-0.5 bg-brand-red text-white text-[8.5px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-lg"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Left Menu Drawer Overlay */}
      <LeftMenuDrawer
        isOpen={isLeftMenuOpen}
        onClose={() => setIsLeftMenuOpen(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        onSearch={onSearch}
      />

    </header>
  );
}
