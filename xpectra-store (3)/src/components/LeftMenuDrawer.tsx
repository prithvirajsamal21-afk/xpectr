import React from "react";
import { 
  X, 
  MapPin, 
  Compass, 
  Tag, 
  Phone, 
  Mail, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  Map,
  ShieldCheck,
  Package
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeftMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onSearch: (query: string) => void;
}

export default function LeftMenuDrawer({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  onSearch
}: LeftMenuDrawerProps) {
  
  const menuCategories = [
    { 
      name: "All Products", 
      id: "All", 
      tag: "EVERYTHING", 
      img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Oversized Tees", 
      id: "Oversized T-Shirts", 
      tag: "TRENDING", 
      img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Classic Fits", 
      id: "Classic T-Shirts", 
      tag: "HOT SELLERS", 
      img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Cargo Pants", 
      id: "Cargo Pants", 
      tag: "UTILITY WORK", 
      img: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Casual Shirts", 
      id: "Casual Shirts", 
      tag: "DRESS CODE", 
      img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Hoodies & Winter", 
      id: "Hoodies & Sweatshirts", 
      tag: "SEASON CAPS", 
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=80&q=80" 
    }
  ];

  const licensingPartners = [
    { 
      name: "Marvel", 
      query: "marvel", 
      img: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Naruto Shippuden", 
      query: "naruto", 
      img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "DC Comics", 
      query: "dc", 
      img: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=80&q=80" 
    },
    { 
      name: "Disney Official", 
      query: "disney", 
      img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=80&q=80" 
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    onSearch(""); // Reset search as well to show full category
    onClose();
  };

  const handleLicenseClick = (query: string) => {
    onSelectCategory("All");
    onSearch(query);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="left-menu-overlay" className="fixed inset-0 z-50 overflow-hidden flex">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
          />

          {/* Left Sliding Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="relative w-screen max-w-[320px] bg-white h-full flex flex-col shadow-2xl z-10 border-r-4 border-slate-900"
          >
            {/* Header section */}
            <div className="p-4 border-b-2 border-slate-900 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-red animate-spin-slow" />
                <h2 className="text-sm font-black text-slate-900 tracking-wider uppercase font-sans">
                  STORE NAVIGATION
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-slate-200 border-2 border-slate-900 rounded-none transition-all active:scale-95 duration-100 cursor-pointer bg-white"
                aria-label="Close menu"
              >
                <X className="w-4 h-4 text-slate-900" />
              </button>
            </div>

            {/* Menu List Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar text-left">
              
              {/* Category Links */}
              <div>
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block mb-2.5">
                  Shop Categories
                </span>
                <div className="space-y-1.5">
                  {menuCategories.map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat.id)}
                        className={`w-full flex items-center justify-between p-2 transition-all text-xs border-2 uppercase font-black tracking-tight cursor-pointer ${
                          isActive 
                            ? "bg-slate-900 text-white border-slate-900" 
                            : "bg-white text-slate-900 border-slate-100 hover:border-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img 
                            src={cat.img} 
                            alt={cat.name} 
                            className="w-10 h-10 object-cover rounded-none border-2 border-slate-900 bg-white flex-shrink-0" 
                            referrerPolicy="no-referrer"
                          />
                          <span>{cat.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-none border ${isActive ? "bg-brand-red/90 text-white border-brand-red" : "bg-gray-100 text-gray-500 border-gray-200"}`}>
                            {cat.tag}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Collapsed Partnerships Shortcuts */}
              <div>
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block mb-2.5">
                  Official Licensing Search
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {licensingPartners.map((partner) => (
                    <button
                      key={partner.name}
                      onClick={() => handleLicenseClick(partner.query)}
                      className="p-1 px-2 border-2 border-slate-200 text-slate-950 hover:border-brand-red font-black uppercase text-center bg-gray-50 hover:bg-red-50/50 transition-all rounded-none cursor-pointer flex items-center gap-2 text-left"
                    >
                      <img 
                        src={partner.img} 
                        alt={partner.name} 
                        className="w-7 h-7 rounded-full object-cover border border-slate-300 flex-shrink-0 bg-white" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-[9.5px] font-black uppercase leading-tight truncate">{partner.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Beautiful Kolkata Flagship Hub Detail */}
              <div id="kolkata-flagship" className="border-2 border-slate-900 bg-red-50/20 p-3.5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-1">
                  <Sparkles className="w-4 h-4 text-brand-red/30" />
                </div>
                <div className="flex items-center gap-1.5 text-brand-red mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10.5px] font-black tracking-wider uppercase">
                    Kolkata Flagship Hub
                  </span>
                </div>
                
                <h4 className="text-[11px] font-black text-slate-900 leading-tight uppercase mb-1">
                  Xpectra Experience Store
                </h4>
                
                <p className="text-[11px] font-semibold text-slate-600 leading-relaxed uppercase">
                  42, Vivekananda Road,<br />
                  Girish Park N, near Haryana Bhavan,<br />
                  Kolkata, West Bengal 700007
                </p>

                <div className="mt-3 pt-3 border-t border-slate-200/60 grid grid-cols-1 gap-1 text-[9.5px] font-bold text-slate-500 uppercase">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>TIMINGs: 10:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>PH: +91 33 2244 5566</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Brand Stamp */}
            <div className="p-4 bg-slate-50 border-t border-slate-150">
              <div className="flex items-center gap-2 mb-1 justify-center">
                <Package className="w-4 h-4 text-slate-450" />
                <span className="text-[9.5px] font-bold tracking-widest text-slate-450 uppercase">
                  ORIGINAL APPAREL DISPATCH
                </span>
              </div>
              <div className="flex items-center gap-1 justify-center text-[10px] text-gray-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Genuine Partner Licensing</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
