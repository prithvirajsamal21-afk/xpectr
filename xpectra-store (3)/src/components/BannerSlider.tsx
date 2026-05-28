import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PromoBanner } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface BannerSliderProps {
  banners: PromoBanner[];
  onCtaClick: (tagQuery: string) => void;
}

export default function BannerSlider({ banners, onCtaClick }: BannerSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, banners.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
  };

  const currentBanner = banners[currentIndex];

  // Map banners to catalog categories or tags when CTA is clicked
  const handleBannerClick = () => {
    if (currentBanner.title.includes("ANIME") || currentBanner.title.includes("NARUTO")) {
      onCtaClick("NARUTO");
    } else if (currentBanner.title.includes("MARVEL")) {
      onCtaClick("MARVEL");
    } else if (currentBanner.title.includes("CARGO")) {
      onCtaClick("Cargo Pants");
    } else if (currentBanner.title.includes("XPECTRA CLUB")) {
      onCtaClick("ARMY");
    } else {
      onCtaClick("All");
    }
  };

  return (
    <div 
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[21/10] md:aspect-[21/7] min-h-[240px] md:min-h-[380px] w-full bg-slate-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`absolute inset-0 w-full h-full flex items-center bg-gradient-to-r ${currentBanner.bgGradient}`}
          >
            {/* Split layout: text info on left / layered graphic on right */}
            <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 z-10 text-white py-6 md:py-0">
              
              <div className="flex-1 text-center md:text-left flex flex-col justify-center items-center md:items-start max-w-xl">
                {/* Visual Accent Badge - Sharp corners for Bold Typography theme */}
                <motion.span 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block bg-brand-red text-white text-[10px] md:text-sm font-black px-4 py-2 rounded-none uppercase tracking-widest mb-3 md:mb-5 shadow-lg"
                >
                  {currentBanner.badge}
                </motion.span>

                {/* Main Heading Text with beautiful italic black display typography */}
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none uppercase italic text-white drop-shadow-xl"
                >
                  {currentBanner.title}
                </motion.h1>

                {/* Subtitle description */}
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 mt-4 md:mt-5 font-bold tracking-wide drop-shadow max-w-lg"
                >
                  {currentBanner.subtitle}
                </motion.p>

                {/* Animated Call-to-Action button - Sharp rect and bold typography text */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  onClick={handleBannerClick}
                  className="mt-5 md:mt-7 bg-brand-red text-white hover:bg-black hover:text-white px-6 sm:px-8 py-2.5 md:py-3.5 rounded-none text-xs md:text-sm font-black tracking-widest uppercase transition-all duration-300 shadow-xl border border-black/10 flex items-center gap-2 cursor-pointer group"
                >
                  <span>{currentBanner.btnText}</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </motion.button>
              </div>

              {/* Banner Right Image Panel */}
              <div className="flex-1 w-full md:w-1/2 h-full relative hidden sm:block md:flex items-center justify-end select-none">
                <div className="w-[85%] h-[80%] relative overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/50">
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 z-10 flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest text-amber-300">COLLABORATION SPECIAL</span>
                    <span className="text-[10px] font-mono text-gray-300">EST. 2026</span>
                  </div>
                  <img
                    src={currentBanner.image}
                    alt={currentBanner.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  {/* Subtle lighting overlay */}
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-8 bg-brand-red" : "w-1.5 md:w-2 bg-white/40 hover:bg-white/80"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Navigation Handlers */}
        <button
          onClick={handlePrev}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/30 hover:bg-black/85 text-white flex items-center justify-center transition-all z-20 hover:scale-105 border border-white/10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/30 hover:bg-black/85 text-white flex items-center justify-center transition-all z-20 hover:scale-105 border border-white/10"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
