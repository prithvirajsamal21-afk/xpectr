import { CategoryQuickLink } from "../types";
import { motion } from "motion/react";
import { Flame } from "lucide-react";

interface CategoryQuickRowProps {
  categories: CategoryQuickLink[];
  selectedCategoryId: string;
  onSelectCategory: (categoryName: string) => void;
}

export default function CategoryQuickRow({
  categories,
  selectedCategoryId,
  onSelectCategory
}: CategoryQuickRowProps) {
  
  // Helper to translate quicklink navigation names to actual catalogs filter
  const handleItemClick = (link: CategoryQuickLink) => {
    // Map IDs back to full products category values
    if (link.id === "oversized-t-shirts") {
      onSelectCategory("Oversized T-Shirts");
    } else if (link.id === "classic-t-shirts") {
      onSelectCategory("Classic T-Shirts");
    } else if (link.id === "cargo-pants") {
      onSelectCategory("Cargo Pants");
    } else if (link.id === "casual-shirts") {
      onSelectCategory("Casual Shirts");
    } else {
      onSelectCategory("All");
    }
  };

  // Convert currently selected Category string back to link id equivalent
  const getMappedActiveId = (cat: string) => {
    if (cat === "Oversized T-Shirts") return "oversized-t-shirts";
    if (cat === "Classic T-Shirts") return "classic-t-shirts";
    if (cat === "Cargo Pants") return "cargo-pants";
    if (cat === "Casual Shirts") return "casual-shirts";
    return "";
  };

  const activeId = getMappedActiveId(selectedCategoryId);

  return (
    <div className="bg-white py-6 md:py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Row Heading */}
        <div className="flex items-center justify-between mb-5 md:mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-3.5 h-6 bg-brand-red" />
            <h2 className="text-xl md:text-2xl font-black tracking-tighter uppercase italic text-gray-900">
              SHOP BY CATEGORY
            </h2>
          </div>
          <span className="text-[10px] md:text-xs text-slate-400 font-black tracking-[0.18em] uppercase">
            SWIPE TO EXPLORE
          </span>
        </div>

        {/* Circular Scrollable Row */}
        <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
          {categories.map((item, index) => {
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center flex-shrink-0 cursor-pointer text-center group"
                onClick={() => handleItemClick(item)}
              >
                {/* Bubble Frame */}
                <div className={`relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full p-1.5 transition-all duration-300 ${
                  isActive 
                    ? "bg-brand-red shadow-premium scale-102 ring-4 ring-red-100" 
                    : "bg-gray-100 hover:bg-gray-200"
                }`}>
                  {/* Inside image */}
                  <div className="relative w-full h-full rounded-full overflow-hidden border border-white">
                    <img
                       src={item.image}
                       alt={item.name}
                       referrerPolicy="no-referrer"
                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>

                  {/* Top-right floating tag / badge */}
                  {item.tag && (
                    <span className="absolute -top-1 -right-2 text-[8px] md:text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-tighter leading-none shadow bg-brand-red text-white">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Subtitle list item text - Bold Typography uppercase font black */}
                <span className={`mt-2.5 text-[11px] sm:text-xs font-black uppercase tracking-tight transition-colors ${
                  isActive 
                    ? "text-brand-red" 
                    : "text-slate-800 group-hover:text-brand-red"
                }`}>
                  {item.name}
                </span>
                
                {/* Minimalist dot indicator */}
                {isActive && (
                  <motion.div 
                    layoutId="activeCategoryDot"
                    className="w-1.5 h-1.5 bg-brand-red rounded-full mt-1" 
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
