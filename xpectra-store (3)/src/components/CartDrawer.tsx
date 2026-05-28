import { useState } from "react";
import { 
  X, 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Bookmark, 
  Heart, 
  ArrowRight,
  ChevronDown
} from "lucide-react";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, size: string, change: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout
}: CartDrawerProps) {
  const [readMore, setReadMore] = useState(false);

  if (!isOpen) return null;

  // Total amount summary
  const estimatedTotal = cart.reduce((acc, item) => {
    return acc + (item.product.price * item.quantity);
  }, 0);

  const handleCheckoutTrigger = () => {
    if (cart.length === 0) {
      alert("Your cart is empty! Choose stunning premium streetwear to check out.");
      return;
    }
    onCheckout();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-white overflow-y-auto w-full h-full text-left font-sans text-neutral-900"
        id="full-screen-cart-page"
      >
        {/* HEADER SECTION - Modeled perfectly after premium video coordinates */}
        <header className="sticky top-0 z-40 bg-white border-b border-neutral-100 px-4 md:px-8 py-4 flex items-center justify-between">
          <button 
            onClick={onClose}
            className="flex items-center gap-1.5 focus:outline-none"
          >
            {/* Elegant Capsule Brand Badge */}
            <div className="bg-neutral-50 border border-neutral-200 text-neutral-900 rounded-full px-4 py-1.5 text-[11px] font-black tracking-widest flex items-center gap-1 hover:bg-neutral-100 transition-colors">
              <span>+</span>
              <span className="uppercase font-mono">XPECTRA CLOTHING</span>
            </div>
          </button>

          {/* Right Header Navigation Widgets */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-black hover:bg-neutral-50 rounded-full transition-colors relative"
              title="Saved Items"
            >
              <Bookmark className="w-5 h-5 text-neutral-800" />
            </button>
            
            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-black hover:bg-neutral-50 rounded-full transition-all relative"
              title="Cart Items Count"
            >
              <ShoppingBag className="w-5 h-5 text-neutral-800" />
              {cart.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-neutral-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>

            {/* Standard safe exit */}
            <button
              onClick={onClose}
              className="p-1 px-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-850 hover:text-black rounded-lg text-xs font-bold font-sans transition-all flex items-center gap-1"
              title="Close to catalog"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>
        </header>

        {/* CORE SCROLLABLE CART STAGE */}
        <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 md:py-14">
          
          {/* Header row: Title & Link */}
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-905">
              Your cart
            </h2>
            <button
              onClick={onClose}
              className="text-xs font-medium text-neutral-600 hover:text-neutral-900 underline underline-offset-4 tracking-wide"
            >
              Continue shopping
            </button>
          </div>

          {cart.length === 0 ? (
            /* EMPTY STATE - Modeled with minimalist high fidelity */
            <div className="py-24 text-center flex flex-col items-center justify-center border-y border-neutral-100">
              <div className="w-16 h-16 rounded-full bg-neutral-50 border border-neutral-150 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-neutral-400" />
              </div>
              <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest">
                YOUR SHOPPING CART IS EMPTY
              </h3>
              <p className="text-xs text-neutral-450 mt-1 max-w-sm leading-relaxed">
                Refine your personal coordinates by discovering our latest drops and pop-culture capsule releases.
              </p>
              <button
                onClick={onClose}
                className="mt-6 bg-black hover:bg-neutral-900 text-white text-[11px] font-black uppercase tracking-widest px-8 py-3.5 rounded-full transition-all"
              >
                Back To Catalog
              </button>
            </div>
          ) : (
            /* FILLED CART DESIGN */
            <div className="space-y-6">
              
              {/* Product list header descriptions */}
              <div className="hidden sm:grid grid-cols-12 pb-2.5 border-b border-neutral-100 text-[10px] font-extrabold tracking-widest text-neutral-400 uppercase select-none">
                <div className="col-span-9 text-left">PRODUCT</div>
                <div className="col-span-3 text-right">TOTAL</div>
              </div>

              {/* CART ROWS */}
              <div className="divide-y divide-neutral-100">
                {cart.map((item) => (
                  <div 
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="py-6 flex gap-4 sm:gap-6 items-start"
                  >
                    {/* Portrait aesthetic Image matching movie perfectly */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-24 sm:w-28 sm:h-34 object-cover rounded-lg border border-neutral-100 flex-shrink-0"
                    />

                    {/* Middle Detail parameters column */}
                    <div className="flex-1 min-w-0 flex flex-col justify-start space-y-2">
                      <div>
                        {/* Title */}
                        <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-tight leading-snug sm:text-sm">
                          {item.product.name}
                        </h3>
                        {/* Price underneath Title */}
                        <p className="text-xs text-neutral-500 font-medium font-mono mt-1">
                          RS. {item.product.price.toLocaleString("en-IN")}
                        </p>
                        {/* Size Choice Coordinates */}
                        <p className="text-[11px] text-neutral-400 font-bold mt-1 uppercase">
                          Size: {item.selectedSize}
                        </p>
                      </div>

                      {/* Interactive block - Increment & Trash */}
                      <div className="flex items-center gap-4 pt-1">
                        {/* Compact custom quantity box aligned exactly after video */}
                        <div className="flex items-center border border-neutral-200 bg-white rounded-md overflow-hidden h-8">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                            className="w-8 h-full flex items-center justify-center hover:bg-neutral-50 active:bg-neutral-100 transition-colors text-neutral-500"
                            title="Decrease Quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-neutral-900 select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                            className="w-8 h-full flex items-center justify-center hover:bg-neutral-50 active:bg-neutral-100 transition-colors text-neutral-500"
                            title="Increase Quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Trash symbol */}
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                          className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-neutral-50 rounded-md transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right column Total price alignment */}
                    <div className="text-right shrink-0 select-none">
                      <span className="text-xs sm:text-sm font-extrabold text-neutral-900 font-mono">
                        RS. {(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>

                  </div>
                ))}
              </div>

              {/* DIVIDER */}
              <div className="border-t border-neutral-150 pt-6">
                
                {/* Checkout summary panel oriented perfectly to the right */}
                <div className="flex flex-col items-end space-y-4 text-right">
                  
                  {/* Summary Price row */}
                  <div className="flex items-baseline justify-end gap-5">
                    <span className="text-xs sm:text-sm font-semibold text-neutral-500">
                      Estimated total
                    </span>
                    <span className="text-lg sm:text-xl font-black text-neutral-950 font-mono">
                      RS. {estimatedTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Tiny instructions line */}
                  <p className="text-[10px] sm:text-xs text-neutral-400 font-medium">
                    Taxes included. Discounts and shipping calculated at checkout.
                  </p>

                  {/* Giant Checkout Pill CTA Button */}
                  <button
                    onClick={handleCheckoutTrigger}
                    className="w-full sm:w-auto sm:min-w-[340px] bg-black hover:bg-neutral-900 text-white font-bold py-3.5 px-10 rounded-full tracking-[0.1em] text-xs transition-all shadow-md active:scale-[0.99] uppercase cursor-pointer"
                  >
                    Check out
                  </button>

                  {/* Clean clear bag link helper */}
                  <button
                    onClick={onClearCart}
                    className="text-[10px] uppercase font-bold text-red-500 hover:underline tracking-widest pt-1"
                  >
                    Clear Cart Catalog
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* BRAND NARRATIVE & SEARCH FOOTER CLONED IN DEPTH FROM VIDEO */}
          <div className="border-t border-neutral-150 mt-16 pt-12 space-y-8 text-neutral-800">
            
            {/* Streetwear brief info paragraph */}
            <div className="text-left space-y-2 max-w-2xl">
              <h4 className="text-xs font-extrabold tracking-wide uppercase text-neutral-900">
                From XPECTRA CLOTHING
              </h4>
              
              <div className="text-xs text-neutral-500 leading-relaxed font-medium space-y-2">
                <p>
                  Xpectra is not just a brand, it’s a streetwear culture. We bring you oversized fits, bold back prints, and exclusive anime-inspired designs made for those who don’t follow trends—they create them. Step into our store for premium quality, unique styles, and a vibe that defines modern street fashion.
                </p>
                {readMore && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pt-1.5"
                  >
                    Our garments use customized heavy combed knits starting at 240 GSM for classic tees up to 600 GSM 
                    reinforced cotton fleeces for double-layered hoodies. Styled for relaxed structural styling and comfortable 
                    all-day movement. Crafted locally, distributed with national express logistics priority coordinates.
                  </motion.p>
                )}
                <button
                  onClick={() => setReadMore(!readMore)}
                  className="text-neutral-900 hover:text-black font-extrabold underline underline-offset-2 block text-[11px]"
                >
                  {readMore ? "Read less" : "Read more..."}
                </button>
              </div>
            </div>

            {/* Popular Searches Categories Linkage bar */}
            <div className="text-left space-y-2 pt-2 border-t border-neutral-50">
              <span className="text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                Popular searches
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-neutral-700 font-bold">
                <button onClick={onClose} className="hover:text-black hover:underline cursor-pointer">Shop by category</button>
                <button onClick={onClose} className="hover:text-black hover:underline cursor-pointer">Shop by style</button>
                <button onClick={onClose} className="hover:text-black hover:underline cursor-pointer">Shop by color</button>
              </div>
            </div>

            {/* GRAND STYLIZED BANNER: "Xspectra / Xspectra" */}
            <div className="text-center py-6 select-none overflow-hidden">
              <h2 style={{ fontFamily: '"Space Grotesk", sans-serif' }} className="text-6xl sm:text-8xl font-black tracking-tight leading-none italic text-neutral-900 opacity-95">
                XPECTRA
              </h2>
            </div>

            {/* EXPANDED COLUMNAR FOOTER MATRIX */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-left text-xs pt-4 border-t border-neutral-100">
              
              {/* Connect */}
              <div className="space-y-2.5">
                <h5 className="font-extrabold text-neutral-950 uppercase tracking-widest text-[11px]">
                  Connect with us
                </h5>
                <ul className="space-y-1.5 text-neutral-500 font-medium">
                  <li className="hover:text-black cursor-pointer">Call</li>
                  <li className="hover:text-black cursor-pointer">Text (WhatsApp)</li>
                  <li className="hover:text-black cursor-pointer">Instagram</li>
                  <li className="hover:text-black cursor-pointer">YouTube</li>
                  <li className="hover:text-black cursor-pointer">LinkedIn</li>
                </ul>
              </div>

              {/* Story */}
              <div className="space-y-2.5">
                <h5 className="font-extrabold text-neutral-950 uppercase tracking-widest text-[11px]">
                  We are XPECTRA
                </h5>
                <ul className="space-y-1.5 text-neutral-500 font-medium font-sans">
                  <li className="hover:text-black cursor-pointer">Our story</li>
                  <li className="hover:text-black cursor-pointer">Walk-in Stores</li>
                  <li className="hover:text-black cursor-pointer">Collaborations</li>
                  <li className="hover:text-black cursor-pointer">Careers</li>
                  <li className="hover:text-black cursor-pointer">Media</li>
                  <li className="hover:text-black cursor-pointer">Blogs</li>
                </ul>
              </div>

              {/* Support */}
              <div className="space-y-2.5 col-span-2 sm:col-span-1">
                <h5 className="font-extrabold text-neutral-950 uppercase tracking-widest text-[11px]">
                  Order Support
                </h5>
                <ul className="space-y-1.5 text-neutral-500 font-medium font-sans">
                  <li className="hover:text-black cursor-pointer">Make a return/Exchange</li>
                  <li className="hover:text-black cursor-pointer">Refund/Exchange policy</li>
                  <li className="hover:text-black cursor-pointer">Track your order</li>
                  <li className="hover:text-black cursor-pointer">Shipping policy</li>
                  <li className="hover:text-black cursor-pointer">FAQ's</li>
                  <li className="hover:text-black cursor-pointer">Terms</li>
                </ul>
              </div>

            </div>

            {/* WHITE VECTOR MINI BAG MODEL - Cloned exactly as shown in final scene */}
            <div className="flex flex-col items-center justify-center pt-8 select-none">
              <div className="relative w-44 h-56 bg-white border border-neutral-250 rounded-xl shadow-md p-6 flex flex-col justify-between items-center bg-gradient-to-b from-neutral-50/20 to-neutral-50/60 group hover:shadow-lg transition-all scale-95 sm:scale-100">
                {/* Bag handles represented elegantly */}
                <div className="absolute -top-4 w-14 h-8 border-2 border-neutral-300 rounded-t-full" />
                
                 {/* Top notch */}
                <div className="w-full flex justify-between items-start">
                  <span className="text-[10px] font-bold text-neutral-300 uppercase">TSS X XPECTRA CLOTHING</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                </div>

                {/* Center bag logo branding */}
                <div className="text-center space-y-1">
                  <p className="text-2xl font-black italic tracking-wide text-neutral-900 leading-none">
                    XPECTRA CLOTHING
                  </p>
                  <p className="text-[8px] font-black tracking-widest text-neutral-400 uppercase">
                    EST. STREETWEAR
                  </p>
                </div>

                {/* Bottom line coordinates */}
                <div className="w-full text-center border-t border-neutral-150 pt-3">
                  <span className="text-[9px] font-extrabold tracking-wider text-neutral-400 uppercase">
                    men premium coordinate
                  </span>
                </div>
              </div>
            </div>
          </div>

        </main>
      </motion.div>
    </AnimatePresence>
  );
}
