import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

interface CollectionCard {
  id: string;
  title: string;
  description: string;
  image: string;
  badge?: string;
  ctaText?: string;
}

const COLLECTIONS: CollectionCard[] = [
  {
    id: "caps",
    title: "Caps",
    description: "Signature streetwear headwear designed with custom premium visual graphics.",
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13ce35?auto=format&fit=crop&w=700&q=85",
    badge: "BG SERIES",
    ctaText: "EXPLORE CAPS"
  },
  {
    id: "polo-club",
    title: "Bluorng Polo Club",
    description: "Heavyweight knitted cotton pique polo wear with elite retro chain-stitched embroidery.",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=700&q=85",
    badge: "SIGNATURE ELITE",
    ctaText: "EXPLORE POLO"
  },
  {
    id: "winter",
    title: "Winter Collection",
    description: "Premium heavy-gauge fleece hoodies and beanies with high-density bird pattern artwork.",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=85",
    badge: "HEAVY POLAR FLEECE",
    ctaText: "EXPLORE COLD SHIELD"
  },
  {
    id: "racing",
    title: "Bluorng Racing Club",
    description: "High-octane racing aesthetics, vintage typography jerseys and speedways graphics.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=85",
    badge: "SPEED DIVISION",
    ctaText: "EXPLORE RACING"
  },
  {
    id: "basics",
    title: "Bluorng Basics",
    description: "Luxury solid color box-fit tees in our ultimate zero-shrink heavyweight fabric.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=85",
    badge: "ESSENTIAL FIT",
    ctaText: "EXPLORE BASICS"
  },
  {
    id: "yacht",
    title: "Yacht Collection",
    description: "Relaxed-fit camp collar linen shirts, perfect for premium open-deck leisure.",
    image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=700&q=85",
    badge: "LEISURE LUXE",
    ctaText: "EXPLORE LINEN"
  }
];

export default function StackedDeckSlider() {
  const [cards, setCards] = useState<CollectionCard[]>(COLLECTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Swipe logic: Cycles the items so the front card moves to the back
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % COLLECTIONS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + COLLECTIONS.length) % COLLECTIONS.length);
  };

  return (
    <div className="bg-neutral-50 py-10 md:py-16 border-b border-neutral-200 overflow-hidden font-product">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="text-left">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-brand-red animate-pulse" />
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-wider text-neutral-900 uppercase">
                NEW ARRIVALS
              </h2>
            </div>
          </div>

          {/* Clean minimal action controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-neutral-300 bg-white hover:border-black flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Previous campaign"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-800" />
            </button>
            <span className="text-xs font-bold tracking-widest text-neutral-400 select-none">
              {(currentIndex + 1).toString().padStart(2, "0")} / {COLLECTIONS.length.toString().padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-neutral-300 bg-white hover:border-black flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Next campaign"
            >
              <ArrowRight className="w-4 h-4 text-neutral-800" />
            </button>
          </div>
        </div>

        {/* 3D Cards Stack Display */}
        <div className="relative h-[480px] sm:h-[520px] md:h-[560px] flex items-center justify-center w-full">
          <div className="relative w-[310px] sm:w-[340px] md:w-[380px] h-[440px] sm:h-[480px] md:h-[520px]">
            {COLLECTIONS.map((card, idx) => {
              // Calculate positional index relative to the active card (currentIndex)
              const position = (idx - currentIndex + COLLECTIONS.length) % COLLECTIONS.length;
              
              // Only render the top 3 cards for performance and visual sanity
              if (position > 2) return null;

              // Top card gets interactive swipe or hover
              const isTop = position === 0;

              // Style offsets depending on position in the stack (cascading background)
              const scale = 1 - position * 0.05;
              const yOffset = position * 18;
              const zIndex = 30 - position;
              const opacity = 1 - position * 0.3;

              return (
                <motion.div
                  key={card.id}
                  style={{
                    transformOrigin: "bottom center",
                    zIndex,
                  }}
                  animate={{
                    scale,
                    y: yOffset,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className={`absolute inset-0 bg-white rounded-[24px] border border-neutral-200/50 shadow-[0_12px_36px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col group ${
                    isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                  }`}
                  drag={isTop ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, info) => {
                    if (info.offset.x > 80) {
                      handlePrev();
                    } else if (info.offset.x < -80) {
                      handleNext();
                    }
                  }}
                >
                  {/* Styled Image backdrop */}
                  <div className="relative w-full flex-1 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    
                    {/* Dark gradient overlay for typography safety */}
                    <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Elite Campaign Badge (Top right) */}
                    {card.badge && (
                      <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm border border-neutral-100 text-slate-900 text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
                        {card.badge}
                      </span>
                    )}

                    {/* Interactive drag instruction overlay helper */}
                    {isTop && (
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                        SWIPE CARD OR DRAG
                      </div>
                    )}

                    {/* Meta description Overlay on bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-6 text-left text-white flex flex-col justify-end">
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase">
                        {card.title}
                      </h3>
                      
                      <p className="text-[11px] sm:text-xs text-neutral-300 font-medium tracking-normal mt-1 max-w-[280px] drop-shadow-sm opacity-90 transition-opacity group-hover:opacity-100">
                        {card.description}
                      </p>

                      <div className="mt-4 flex items-center gap-1">
                        <span className="text-[10px] sm:text-[11.5px] text-white font-black uppercase tracking-wider underline underline-offset-4 decoration-brand-red decoration-2">
                          {card.ctaText}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-red transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Visual Dots Indicators */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {COLLECTIONS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i 
                  ? "w-8 bg-black" 
                  : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
