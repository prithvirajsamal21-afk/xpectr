import { useState, useEffect } from "react";
import { 
  X, 
  Star, 
  Shield, 
  TrendingUp, 
  Sparkles, 
  ShoppingBag, 
  ArrowLeft, 
  Heart, 
  CheckCircle, 
  Tag, 
  Truck,
  Award,
  Bookmark,
  Info,
  ChevronLeft,
  ChevronRight,
  Ruler
} from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onOpenCart?: () => void;
  onCheckout?: () => void;
}

// Solid fallback image array generator
const getAugmentedImages = (product: Product): string[] => {
  const base = [...product.images];
  
  const fallbacks: Record<string, string[]> = {
    "Oversized T-Shirts": [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
    ],
    "Classic T-Shirts": [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503341380353-903399479870?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80"
    ],
    "Cargo Pants": [
      "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80"
    ],
    "Casual Shirts": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620012253295-c05cb1e74008?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-159675389378-7fd0c1c58f21?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80"
    ],
    "Hoodies & Sweatshirts": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80"
    ]
  };

  const cat = product.category || "Oversized T-Shirts";
  const catFallbacks = fallbacks[cat] || fallbacks["Oversized T-Shirts"];
  
  let index = 0;
  while (base.length < 4 && index < catFallbacks.length) {
    const candidate = catFallbacks[index];
    if (!base.includes(candidate)) {
      base.push(candidate);
    }
    index++;
  }
  
  while (base.length < 4) {
    base.push(product.images[0]);
  }
  
  return base.slice(0, 4);
};

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onOpenCart,
  onCheckout
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "washcare" | "shipping">("details");
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.style.overflow = "hidden";
      
      const savedWishlist = localStorage.getItem("tss_wishlist_v1");
      if (savedWishlist) {
        try {
          const arr = JSON.parse(savedWishlist);
          setIsWishlisted(arr.some((item: any) => item.id === product.id));
        } catch (e) {
          console.error(e);
        }
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [product]);

  if (!product) return null;

  const augmentedImages = getAugmentedImages(product);

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 3000);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size first to Buy Now!");
      return;
    }
    onAddToCart(product, selectedSize);
    onClose();
    if (onCheckout) {
      onCheckout();
    } else if (onOpenCart) {
      onOpenCart();
    }
  };

  const toggleLocalWishlist = () => {
    const savedWishlist = localStorage.getItem("tss_wishlist_v1");
    let currentArr: Product[] = [];
    if (savedWishlist) {
      try {
        currentArr = JSON.parse(savedWishlist);
      } catch (e) {
        currentArr = [];
      }
    }
    const isPresent = currentArr.some((item) => item.id === product.id);
    if (isPresent) {
      currentArr = currentArr.filter((item) => item.id !== product.id);
      setIsWishlisted(false);
    } else {
      currentArr.push(product);
      setIsWishlisted(true);
    }
    localStorage.setItem("tss_wishlist_v1", JSON.stringify(currentArr));
    window.dispatchEvent(new Event("storage"));
  };

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % augmentedImages.length);
  };

  const prevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + augmentedImages.length) % augmentedImages.length);
  };

  // Define dynamic content for tabs based on product
  const tabContent = {
    details: {
      title: "Details",
      points: product.category === "Cargo Pants" ? [
        "Heavyweight twill micro-sateen material",
        "Double reinforcement on pocket panels",
        "Premium zipper details and adjustments",
        "Multi-utility tactical pockets for premium coordinates"
      ] : product.category === "Hoodies & Sweatshirts" ? [
        "100% Cotton fleece lining",
        "Heavy weight - 600 gsm total (470 gsm fleece + 120 gsm lining)",
        "Double-layered plush hood with drawcords",
        "Sand washed with premium star studs representation"
      ] : [
        "100% Premium Combed Cotton",
        "High GSM (240gsm) soft knit fabric fit",
        "Durable screening and wash-proof colors",
        "Pre-shrunk build with side-seams for stability"
      ]
    },
    washcare: {
      title: "Washcare",
      points: [
        "Machine wash cold, inside out with like colors",
        "Use mild detergent, do not bleach or tumble dry",
        "Warm iron inside out if needed, avoid ironing on print",
        "Do not dry clean for long-lasting fabric fibers"
      ]
    },
    shipping: {
      title: "Shipping & Exchanges",
      points: [
        "Complimentary express delivery nationwide within 2-4 business days",
        "Hassle-free 10-day door-step size replacement and store swaps",
        "Instant shipment tracking coordinates sent via SMS and Email",
        "Zero hidden fees. Secure COD and digital payment pipelines"
      ]
    }
  };

  // Standard clothing sizes to maintain the beautiful grid layout like the mobile app screenshot
  const standardApparelSizes = ["XXXS", "XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL"];
  const standardWaistSizes = ["28", "30", "32", "34", "36", "38"];
  const allSizesList = product.category === "Cargo Pants" ? standardWaistSizes : standardApparelSizes;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-md overflow-y-auto w-full h-full flex items-center justify-center p-0 md:p-4"
        id="product-details-page"
      >
        {/* Full screen product stage layout - mobile optimized, responsive layout */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="bg-white w-full max-w-4xl h-full md:h-auto md:max-h-[92vh] md:rounded-[24px] shadow-2xl flex flex-col overflow-hidden relative"
        >
          {/* Top Bar Navigation Header */}
          <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-neutral-100 px-4 md:px-6 py-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center gap-1 text-neutral-800 hover:text-black font-semibold text-xs md:text-sm transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Catalog</span>
            </button>

            <span className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-400 hidden sm:inline">
              {product.officialLicense || "TSS ESSENTIALS"} X CO-LAB
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleLocalWishlist}
                className={`p-2 rounded-full border transition-all active:scale-90 flex items-center justify-center cursor-pointer ${
                  isWishlisted
                    ? "bg-red-50 border-red-200 text-red-500"
                    : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 bg-neutral-100 text-neutral-800 hover:bg-neutral-200 hover:text-black rounded-full transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                title="Close View"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Immersive Contents Scroll Frame */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-0">
            <div className="grid grid-cols-1 md:grid-cols-2">
              
              {/* Image Segment (Upper on Mobile, Left Column on Desktop) */}
              <div className="bg-neutral-50 flex flex-col justify-between relative md:border-r border-neutral-100">
                <div className="aspect-[4/5] w-full relative overflow-hidden flex items-center justify-center">
                  <motion.img
                    key={activeImageIdx}
                    initial={{ opacity: 0.8 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    src={augmentedImages[activeImageIdx]}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Top-left Brand Overlaid Capsule Tag */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur border border-neutral-100 text-neutral-900 rounded-full px-4 py-1.5 text-xs font-black flex items-center gap-1.5 shadow-sm">
                    <span className="text-neutral-900">+</span>
                    <span className="uppercase tracking-wider">
                      {product.officialLicense || "BLUORNO"}
                    </span>
                  </div>

                  {/* Left-Right Slider Controls */}
                  <button
                    onClick={prevImage}
                    className="absolute left-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-neutral-800 shadow-sm border border-neutral-100 active:scale-90 transition-transform"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-neutral-800 shadow-sm border border-neutral-100 active:scale-90 transition-transform"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Slide index number badge on bottom left of the image (6/7 style) */}
                  <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-xs text-white text-[11px] font-medium tracking-widest px-3 py-1 rounded-full">
                    {activeImageIdx + 1} / {augmentedImages.length}
                  </div>
                </div>

                {/* Sub-images thumbnail track */}
                <div className="p-4 grid grid-cols-4 gap-2 bg-white">
                  {augmentedImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative aspect-[3/3.8] overflow-hidden border transition-all rounded-lg ${
                        idx === activeImageIdx
                          ? "border-black ring-1 ring-black scale-[1.03]"
                          : "border-neutral-200 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt="detail view index"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkout Metrics (Lower on Mobile, Right Column on Desktop) */}
              <div className="p-5 md:p-6 lg:p-8 flex flex-col justify-start">
                
                {/* Title & Brand Bookmark Frame */}
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-neutral-900 leading-tight tracking-tight uppercase flex items-center gap-2">
                      {product.name}
                      <button 
                        onClick={() => setIsBookmarked(!isBookmarked)}
                        className="text-neutral-400 hover:text-black transition-colors"
                        title="Save Item"
                      >
                        <Bookmark className={`w-4 h-4 md:w-5 md:h-5 ${isBookmarked ? "text-amber-500 fill-amber-500" : ""}`} />
                      </button>
                    </h2>
                    
                    {/* Price Coordinates directly below Title */}
                    <div className="flex items-baseline gap-2 mt-1.5">
                      <span className="text-base font-extrabold text-neutral-900">
                        RS. {product.price.toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice > product.price && (
                        <>
                          <span className="text-xs text-neutral-400 line-through">
                            RS. {product.originalPrice.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded uppercase">
                            SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Size Guide aligned to the Right */}
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-neutral-200 hover:border-black rounded-full text-[10px] md:text-xs font-semibold text-neutral-700 hover:text-black transition-all bg-white shadow-xs cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <hr className="my-4 border-neutral-100" />

                {/* Sizing grid section - Premium oval capsules wrap grid */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-black text-neutral-900 uppercase tracking-wider">
                      SELECT SIZE
                    </span>
                    {selectedSize && (
                      <span className="text-[11px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase">
                        FIT SIZE {selectedSize} CHOSEN
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {allSizesList.map((size) => {
                      const isAvailable = product.sizes.includes(size);
                      const isSelected = selectedSize === size;

                      return (
                        <button
                          key={size}
                          disabled={!isAvailable}
                          onClick={() => handleSizeSelect(size)}
                          className={`py-2 rounded-full border text-center text-xs font-bold font-sans transition-all flex items-center justify-center cursor-pointer ${
                            !isAvailable
                              ? "bg-neutral-50/50 text-neutral-300 border-neutral-100 cursor-not-allowed line-through"
                              : isSelected
                              ? "bg-black text-white border-black scale-102 shadow-md"
                              : "bg-white text-neutral-800 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-800"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bag Success Feedback Overlay inline */}
                <AnimatePresence>
                  {justAdded && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-4 flex items-center gap-2 text-xs font-bold text-green-700 bg-green-50 border border-green-200 rounded-xl p-3"
                    >
                      <CheckCircle className="w-4.5 h-4.5 text-green-600 flex-shrink-0" />
                      <span className="uppercase tracking-wide">
                        Successfully added Size {selectedSize} to your Bag!
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Double Core Action Buttons strictly modeled after screenshot */}
                <div className="flex flex-col gap-3 mb-6">
                  {/* ADD TO BAG */}
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-4 text-xs tracking-[0.2em] font-black uppercase rounded-full border border-black bg-white text-black hover:bg-neutral-50 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>ADD TO BAG</span>
                  </button>

                  {/* BUY NOW */}
                  <button
                    onClick={handleBuyNow}
                    className="w-full py-4 text-xs tracking-[0.2em] font-black uppercase rounded-full bg-black text-white hover:bg-neutral-900 active:scale-95 transition-all text-center cursor-pointer shadow-lg"
                  >
                    BUY NOW
                  </button>
                </div>

                {/* Premium Tabbed specifications section */}
                <div className="border-t border-neutral-100 pt-5">
                  <div className="flex gap-6 border-b border-neutral-100 mb-4 pb-2.5 overflow-x-auto no-scrollbar">
                    {(["details", "washcare", "shipping"] as const).map((tab) => {
                      const isActive = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`text-xs uppercase font-extrabold tracking-wider whitespace-nowrap transition-all relative pb-2 cursor-pointer ${
                            isActive ? "text-neutral-900" : "text-neutral-400 hover:text-neutral-600"
                          }`}
                        >
                          <span>{tab === "details" ? "Details & Description" : tab === "washcare" ? "Washcare" : "Shipping"}</span>
                          {isActive && (
                            <motion.div
                              layoutId="activeTabUnderline"
                              className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Tab Panel details listings */}
                  <div className="text-left py-1 text-xs text-neutral-600 leading-relaxed font-medium space-y-2">
                    <p className="font-extrabold text-neutral-900 uppercase tracking-wider text-[11px] mb-2">
                      {tabContent[activeTab].title} Coordinates:
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 text-neutral-700 font-sans">
                      {tabContent[activeTab].points.map((pt, idx) => (
                        <li key={idx} className="tracking-tight">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </motion.div>

        {/* Size Guide Overlaid Dialog Panel */}
        <AnimatePresence>
          {showSizeGuide && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative"
              >
                <div className="flex justify-between items-center border-b border-neutral-100 pb-3 mb-4">
                  <h3 className="text-sm font-black text-neutral-950 uppercase tracking-wider flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-brand-red" />
                    <span>SIZING BLUEPRINT CHART</span>
                  </h3>
                  <button
                    onClick={() => setShowSizeGuide(false)}
                    className="p-1 hover:bg-neutral-100 rounded-full text-neutral-500 hover:text-black transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Sizing grid specifications */}
                <div className="overflow-x-auto rounded-xl border border-neutral-100">
                  <table className="w-full text-left text-xs text-neutral-600">
                    <thead className="bg-neutral-50 text-neutral-900 font-bold uppercase tracking-wider border-b border-neutral-100">
                      <tr>
                        <th className="px-4 py-3">Size</th>
                        <th className="px-4 py-3">Chest (in)</th>
                        <th className="px-4 py-3">Length (in)</th>
                        <th className="px-4 py-3">Sleeve (in)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 font-sans">
                      {[
                        { size: "XXS", chest: "36", len: "26.5", sleeve: "7.5" },
                        { size: "XS", chest: "38", len: "27", sleeve: "8" },
                        { size: "S", chest: "40", len: "28", sleeve: "8.5" },
                        { size: "M", chest: "42", len: "29", sleeve: "9" },
                        { size: "L", chest: "44", len: "30", sleeve: "9.5" },
                        { size: "XL", chest: "46", len: "31", sleeve: "10" },
                        { size: "XXL", chest: "48", len: "32", sleeve: "10.5" },
                        { size: "XXXL", chest: "50", len: "33", sleeve: "11" },
                      ].map((row) => (
                        <tr key={row.size} className="hover:bg-neutral-55/40">
                          <td className="px-4 py-2.5 font-bold text-neutral-900">{row.size}</td>
                          <td className="px-4 py-2.5">{row.chest}</td>
                          <td className="px-4 py-2.5">{row.len}</td>
                          <td className="px-4 py-2.5">{row.sleeve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 p-3 bg-neutral-50 rounded-xl flex items-start gap-2 text-[10.5px] text-neutral-500 font-medium">
                  <Info className="w-4 h-4 text-neutral-400 shrink-0" />
                  <p>Measurements may deviate up to 0.5 inches due to manual cutting procedures. Choose size based on your desired fit preference.</p>
                </div>

                <button
                  onClick={() => setShowSizeGuide(false)}
                  className="mt-5 w-full py-2.5 bg-neutral-950 text-white hover:bg-neutral-900 font-bold text-xs rounded-full uppercase tracking-wider"
                >
                  Close Chart
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </AnimatePresence>
  );
}
