import React, { useState } from "react";
import { Heart, Star, ShoppingCart, Eye, Sparkles } from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  onQuickView
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Helper to resolve fine-grain image tags matching the screenshot exactly
  const getElegantImageTag = () => {
    const categoryLower = product.category.toLowerCase();
    const nameLower = product.name.toLowerCase();
    
    if (nameLower.includes("linen") || nameLower.includes("breeze")) {
      return "│ LINEN BLEND";
    }
    if (categoryLower.includes("cargo")) {
      return "│ STRETCHABLE FABRIC";
    }
    if (categoryLower.includes("hoodie") || categoryLower.includes("sweatshirt")) {
      return "│ PREMIUM HEAVY GAUGE";
    }
    if (nameLower.includes("batman") || nameLower.includes("gojo")) {
      return "│ PREMIUM HEAVY GAUGE FABRIC";
    }
    
    // Fallback based on design options
    if (product.tag) {
      return `│ ${product.tag}`;
    }
    return "│ OVERSIZED FIT";
  };

  // Helper to determine if product deserves a special banner (like Navrasa / special items in the screenshot)
  const showCustomBanner = () => {
    const id = product.id;
    return id === "prod-casual-linen-white" || id === "prod-iron-supima" || id === "prod-naruto-kakashi";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      onClick={() => onQuickView(product)}
      className="group relative bg-white overflow-hidden flex flex-col transition-all duration-300 cursor-pointer font-product text-left"
      onMouseEnter={() => { setHovered(true); setActiveImageIdx(1); }}
      onMouseLeave={() => { setHovered(false); setActiveImageIdx(0); }}
    >
      {/* Product Image Stage (Sleek borderless aesthetic) */}
      <div className="relative aspect-[3/4.2] bg-neutral-50 overflow-hidden rounded-none">
        
        {/* Wishlist Toggle Button (Top-Right Circle glass-feel) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToWishlist(product);
          }}
          className="absolute top-3.5 right-3.5 z-20 w-8.5 h-8.5 rounded-full bg-white/75 backdrop-blur-md text-slate-800 hover:text-brand-red flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 transition-transform group-active:scale-125 ${isWishlisted ? "fill-brand-red text-brand-red" : "text-gray-500 hover:text-brand-red"}`} />
        </button>

        {/* Dynamic Image Tag matching description overlay in top-left */}
        <span className="absolute top-3.5 left-3.5 z-20 text-[9.5px] text-white font-extrabold uppercase tracking-widest drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] flex items-center gap-1">
          {getElegantImageTag()}
        </span>

        {/* Circular texture/swatch tag for premium pants/linen like screenshot */}
        {(product.category === "Cargo Pants" || product.name.includes("Linen")) && (
          <div className="absolute top-16 right-3.5 z-20 w-11 h-11 bg-white/80 backdrop-blur-sm rounded-full border border-neutral-200 p-0.5 flex flex-col items-center justify-center text-center shadow-[0_2px_6px_rgba(0,0,0,0.05)]">
            <span className="text-[7.5px] font-black text-slate-900 leading-none uppercase">TEXTURED</span>
            <span className="text-[6.5px] text-neutral-500 tracking-tighter leading-none mt-0.5">FABRIC</span>
          </div>
        )}

        {/* Image element with dual hovering capabilities */}
        <img
          src={product.images[activeImageIdx] || product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103 pointer-events-none"
        />

        {/* Special Parisian banner footer overlay on some items */}
        {showCustomBanner() && (
          <div className="absolute bottom-0 inset-x-0 bg-black text-white text-[8px] sm:text-[9px] py-1.5 text-center font-bold tracking-widest uppercase font-product">
            DEBUTED AT PARIS FASHION WEEK
          </div>
        )}

        {/* Hover overlay with a quiet elegant View Details signpost */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <div className="bg-white/95 backdrop-blur-sm text-neutral-900 text-[10px] font-black tracking-widest uppercase px-4 py-2 bg-white flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span>VIEW DETAILS</span>
          </div>
        </div>
      </div>

      {/* Info Details Section with Premium Clean Typography */}
      <div className="pt-3 pb-4 px-0.5 flex-1 flex flex-col justify-between bg-white text-left">
        <div>
          {/* Product Title */}
          <h3 className="text-[13px] sm:text-[14px] font-bold text-neutral-800 group-hover:text-brand-red transition-colors line-clamp-1 leading-tight tracking-tight mt-0.5">
            {product.name}
          </h3>

          {/* Clean Muted Category */}
          <p className="text-[11.5px] sm:text-[12px] text-neutral-500 font-medium tracking-normal mt-1 leading-none">
            {product.category === "Oversized T-Shirts" ? "Oversized Fit Shirts" : product.category}
          </p>
        </div>

        {/* Clean pricing row (no clutter, just raw value as requested) */}
        <div className="mt-1.5 text-left flex items-baseline gap-2">
          <span className="text-[13.5px] sm:text-[14.5px] font-extrabold text-neutral-900 leading-none">
            ₹ {product.price}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[10px] sm:text-xs text-neutral-450 line-through font-medium">
              ₹{product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
