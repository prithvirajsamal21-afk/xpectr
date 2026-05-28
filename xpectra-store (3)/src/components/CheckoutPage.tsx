import { useState, FormEvent } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  Search, 
  HelpCircle, 
  Tag, 
  Check, 
  X, 
  ShoppingBag, 
  ArrowLeft, 
  CreditCard, 
  Percent, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Lock,
  Loader2
} from "lucide-react";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CheckoutPageProps {
  cart: CartItem[];
  onClose: () => void;
  onClearCart: () => void;
  userEmail?: string;
}

export default function CheckoutPage({
  cart,
  onClose,
  onClearCart,
  userEmail = "prithvirajsamal21@gmail.com"
}: CheckoutPageProps) {
  // Toggle summary on mobile
  const [showSummaryMobile, setShowSummaryMobile] = useState(false);

  // Form Fields State
  const [email, setEmail] = useState(userEmail);
  const [emailNewsletter, setEmailNewsletter] = useState(true);
  
  const [country, setCountry] = useState("India");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [stateCode, setStateCode] = useState("West Bengal");
  const [pinCode, setPinCode] = useState("");
  const [phone, setPhone] = useState("");
  const [saveInfo, setSaveInfo] = useState(true);

  // States
  const [paymentMethod, setPaymentMethod] = useState<"cashfree" | "snapmint" | "cod">("cashfree");
  const [billingSame, setBillingSame] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [activeDiscount, setActiveDiscount] = useState<"XPECTRANEW" | "VIPMEMBERS" | "VIPFREE" | null>(null);
  const [promoError, setPromoError] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Pricing calculations
  const itemsSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const estimatedTax = Math.round(itemsSubtotal * 0.05); // 5% GST

  // Free shipping over 999
  let shippingFee = itemsSubtotal > 999 || itemsSubtotal === 0 ? 0 : 99;
  if (activeDiscount === "VIPFREE") {
    shippingFee = 0;
  }

  // Promo discounts
  let discountAmount = 0;
  if (activeDiscount === "XPECTRANEW") {
    discountAmount = Math.round(itemsSubtotal * 0.10);
  } else if (activeDiscount === "VIPMEMBERS") {
    discountAmount = Math.round(itemsSubtotal * 0.15);
  }

  const grandTotal = Math.max(0, itemsSubtotal + estimatedTax + shippingFee - discountAmount);

  // Coupons trigger
  const handleApplyPromo = () => {
    setPromoError("");
    const code = promoCode.trim().toUpperCase();
    if (code === "XPECTRANEW") {
      setActiveDiscount("XPECTRANEW");
    } else if (code === "VIPMEMBERS") {
      setActiveDiscount("VIPMEMBERS");
    } else if (code === "VIPFREE") {
      setActiveDiscount("VIPFREE");
    } else {
      setPromoError("Invalid Promo Code! Use code: XPECTRANEW or VIPMEMBERS");
    }
    setPromoCode("");
  };

  const handleRemovePromo = () => {
    setActiveDiscount(null);
  };

  // Submit trigger
  const handleSubmitPay = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !address || !city || !pinCode || !phone) {
      alert("Please check and fill in all mandatory billing address fields.");
      return;
    }

    setIsProcessing(true);
    // Simulate premium payment gateways processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
    }, 2800);
  };

  const handleBackToStore = () => {
    onClearCart();
    onClose();
  };

  return (
    <div className="absolute inset-0 bg-white z-50 text-left overflow-y-auto font-sans text-neutral-800">
      
      {/* Dynamic Payment Gate Loading Processing state overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <Loader2 className="w-12 h-12 text-white animate-spin mb-4" />
            <h2 className="text-xl font-bold text-white tracking-widest uppercase mb-2">
              Verifying Encrypted Credentials
            </h2>
            <p className="text-sm text-neutral-400 max-w-sm">
              Connecting with high-security Cashfree APIs. Please do not close this browser frame or press refresh.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS STAGE */}
      <AnimatePresence>
        {isDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-white flex flex-col justify-between"
          >
            {/* Header Success logo */}
            <div className="border-b border-neutral-100 py-6 text-center">
              <h1 className="text-3xl font-extrabold tracking-widest text-neutral-900 uppercase font-mono">
                Bluorng
              </h1>
            </div>

            {/* Content body */}
            <div className="max-w-xl mx-auto w-full px-6 py-12 flex-1 flex flex-col justify-center items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-300 flex items-center justify-center animate-bounce">
                <Check className="w-10 h-10" />
              </div>
              
              <div>
                <span className="text-[11px] font-black uppercase text-emerald-600 tracking-[0.2em] bg-emerald-50 px-3 py-1 rounded-full">
                  Confirmed Order
                </span>
                <h2 className="text-2xl font-black text-neutral-900 uppercase tracking-widest mt-3">
                  Thank You for Your Order!
                </h2>
                <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
                  Your purchase transaction of <span className="font-bold text-black">RS. {grandTotal.toLocaleString("en-IN")}</span> has been verified successfully. A confirmation receipt with live tracking credentials has been dispatched to <span className="font-semibold text-neutral-800">{email}</span>.
                </p>
              </div>

              {/* Order specifications card */}
              <div className="bg-neutral-50 rounded-2xl border border-neutral-250 p-5 w-full text-left space-y-3.5 divide-y divide-neutral-100">
                <div className="flex justify-between text-xs pt-0">
                  <span className="text-neutral-400">Order Reference ID:</span>
                  <span className="font-mono font-bold text-neutral-900 uppercase tracking-wider">
                    BLU-MEMBER-{(Math.floor(Math.random() * 900000) + 100000)}
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-3">
                  <span className="text-neutral-400">Payment Channel:</span>
                  <span className="font-bold text-neutral-900 uppercase tracking-wider">
                    {paymentMethod === "cashfree" ? "Cashfree (Cards/UPI)" : paymentMethod === "snapmint" ? "Snapmint EMI" : "Cash on Delivery"}
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-3">
                  <span className="text-neutral-400">Shipping Details:</span>
                  <span className="font-bold text-neutral-900">
                    {firstName} {lastName} ({phone})
                  </span>
                </div>
                <div className="flex justify-between text-xs items-start gap-4 pt-3">
                  <span className="text-neutral-400 shrink-0">Delivery Address:</span>
                  <span className="font-semibold text-neutral-800 text-right leading-relaxed text-[11px] max-w-[240px]">
                    {address}, {city}, {stateCode} - {pinCode}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBackToStore}
                className="w-full bg-black hover:bg-neutral-900 text-white font-black py-4 rounded-xl text-xs tracking-widest uppercase transition-all shadow-md"
              >
                Continue Browsing
              </button>
            </div>

            {/* Bottom policy links */}
            <div className="border-t border-neutral-100 py-6 text-center text-[10px] text-neutral-400">
              © {new Date().getFullYear()} BLUORNO Co. All Rights Reserved. Fully Encrypted.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DUAL SHIELD HEADER METRIC (Close checkout / Back to catalog) */}
      <div className="sticky top-0 z-45 bg-white border-b border-neutral-150 px-6 py-4 flex items-center justify-between">
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 text-neutral-800 hover:text-black font-semibold text-xs transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Exit Checkout</span>
        </button>

        <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-neutral-400 flex items-center gap-1.5 select-none">
          <Lock className="w-3.5 h-3.5 text-neutral-400" />
          <span>Secure Shopify-gate checkout</span>
        </span>
      </div>

      {/* MOBILE COLLAPSIBLE DROPDOWN SUMMARY */}
      <div className="block lg:hidden bg-neutral-50 border-b border-neutral-200">
        <button
          onClick={() => setShowSummaryMobile(!showSummaryMobile)}
          className="w-full px-6 py-4 flex items-center justify-between text-xs font-semibold text-neutral-800 hover:bg-neutral-100/60 transition-colors"
        >
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-neutral-600" />
            <span className="text-neutral-900 uppercase tracking-wider font-extrabold">
              {showSummaryMobile ? "Hide order summary" : "Show order summary"}
            </span>
            {showSummaryMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          <span className="text-neutral-900 font-extrabold font-mono text-sm">
            RS. {grandTotal.toLocaleString("en-IN")}.00
          </span>
        </button>

        <AnimatePresence>
          {showSummaryMobile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-neutral-200 bg-neutral-50 px-6 py-4 space-y-4"
            >
              {/* Product items lists */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center gap-4 text-xs">
                    <div className="relative flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-18 object-cover rounded-lg border border-neutral-200 bg-white"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-neutral-900 uppercase truncate leading-snug">{item.product.name}</h4>
                      <p className="text-[10px] text-neutral-400 font-medium">Size: {item.selectedSize}</p>
                    </div>
                    <span className="font-extrabold text-neutral-900 font-mono">
                      RS. {(item.product.price * item.quantity).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                ))}
              </div>

              <hr className="border-neutral-200" />

              {/* Promo validation */}
              <div className="space-y-2">
                <span className="text-[10px] font-black text-neutral-400 tracking-wider block uppercase">
                  PROMO DISCOUNTS
                </span>
                {activeDiscount ? (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-between border border-emerald-200 text-xs font-bold">
                    <span>COUPON {activeDiscount} INSTALLED</span>
                    <button onClick={handleRemovePromo} className="text-red-600 underline text-[10px] font-extrabold uppercase">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER PROMOCODE"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                      className="flex-1 text-xs border border-neutral-300 rounded px-3 py-2 uppercase placeholder:text-neutral-400 focus:outline-none focus:border-black font-semibold"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-black text-white text-[11px] font-bold px-4 rounded hover:bg-neutral-900 transition-colors uppercase tracking-widest"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {promoError && <p className="text-[10px] text-red-500 font-bold">{promoError}</p>}
              </div>

              <hr className="border-neutral-250" />

              {/* Numeric sum summary */}
              <div className="space-y-2 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-extrabold text-neutral-900 font-mono">RS. {itemsSubtotal.toLocaleString("en-IN")}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated GST (5%)</span>
                  <span className="font-extrabold text-neutral-900 font-mono">RS. {estimatedTax.toLocaleString("en-IN")}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-extrabold text-neutral-900 font-mono">
                    {shippingFee === 0 ? <span className="text-emerald-600 uppercase">FREE</span> : `RS. ${shippingFee}.00`}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Promo Code Discount</span>
                    <span className="font-mono">-RS. {discountAmount.toLocaleString("en-IN")}.00</span>
                  </div>
                )}
                <div className="border-t border-neutral-200 pt-2 flex justify-between font-black text-neutral-900 text-sm uppercase tracking-wider">
                  <span>Total</span>
                  <span className="text-lg font-mono">RS. {grandTotal.toLocaleString("en-IN")}.00</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CORE SPLIT GRID STRUCTURE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          
          {/* LEFT COLUMN: CONTACT, DELIVERY & STORES (60%) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Store branding logo title */}
            <div className="text-left pb-4 hidden lg:block border-b border-neutral-100">
              <h1 className="text-4xl font-extrabold tracking-[0.3em] text-neutral-900 uppercase font-mono select-none">
                Bluorng
              </h1>
            </div>

            <form onSubmit={handleSubmitPay} className="space-y-10">
              
              {/* CONTACT SEGMENT */}
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-extrabold text-neutral-900 uppercase tracking-wider">
                    Contact Details
                  </h3>
                  <span className="text-xs text-neutral-500">
                    Already registered? <span className="underline cursor-pointer hover:text-black font-semibold">Sign In</span>
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <input
                      required
                      type="email"
                      id="contact-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Recipient Email Address"
                      className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black transition-all pt-5 pb-2"
                    />
                    <label htmlFor="contact-email" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                      Email Address
                    </label>
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-neutral-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={emailNewsletter}
                      onChange={(e) => setEmailNewsletter(e.target.checked)}
                      className="w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black rounded cursor-pointer accent-black"
                    />
                    <span>Email me with exclusive drops and premium alerts</span>
                  </label>
                </div>
              </div>

              {/* DELIVERY SEGMENT */}
              <div className="space-y-4 text-left">
                <h3 className="text-base font-extrabold text-neutral-900 uppercase tracking-wider">
                  Delivery Address
                </h3>

                <div className="space-y-3">
                  {/* Country */}
                  <div className="relative">
                    <select
                      id="delivery-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full text-xs font-semibold border border-neutral-300 rounded-lg p-3.5 pt-5 pb-2 bg-white appearance-none focus:outline-none focus:border-black"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United Arab Emirates">United Arab Emirates</option>
                    </select>
                    <label htmlFor="delivery-country" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                      Country/Region
                    </label>
                    <ChevronDown className="absolute right-4.5 top-4.5 w-4 h-4 text-neutral-405 pointer-events-none" />
                  </div>

                  {/* Name columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <input
                        required
                        type="text"
                        id="delivery-firstname"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black pt-5 pb-2"
                      />
                      <label htmlFor="delivery-firstname" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                        First Name
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        required
                        type="text"
                        id="delivery-lastname"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black pt-5 pb-2"
                      />
                      <label htmlFor="delivery-lastname" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                        Last Name
                      </label>
                    </div>
                  </div>

                  {/* Address lookup with details search element */}
                  <div className="relative">
                    <input
                      required
                      type="text"
                      id="delivery-address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat, House no., Building, Street address"
                      className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 pr-12 focus:outline-none focus:border-black pt-5 pb-2"
                    />
                    <label htmlFor="delivery-address" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                      Street Address
                    </label>
                    <Search className="absolute right-4 top-4 text-neutral-400 w-5 h-5 pointer-events-none" />
                  </div>

                  {/* Apartment, Suite (Optional) */}
                  <div className="relative">
                    <input
                      type="text"
                      id="delivery-apartment"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      placeholder="Apartment, suite, unit, floor, etc. (optional)"
                      className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black pt-5 pb-2"
                    />
                    <label htmlFor="delivery-apartment" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                      Apartment, suite, etc. (optional)
                    </label>
                  </div>

                  {/* City & State details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="relative sm:col-span-1">
                      <input
                        required
                        type="text"
                        id="delivery-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black pt-5 pb-2"
                      />
                      <label htmlFor="delivery-city" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                        City
                      </label>
                    </div>

                    <div className="relative sm:col-span-1">
                      <select
                        id="delivery-state"
                        value={stateCode}
                        onChange={(e) => setStateCode(e.target.value)}
                        className="w-full text-xs font-semibold border border-neutral-300 rounded-lg p-3.5 pt-5 pb-2 bg-white appearance-none focus:outline-none focus:border-black"
                      >
                        <option value="West Bengal">West Bengal</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Haryana">Haryana</option>
                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Telangana">Telangana</option>
                        <option value="Gujarat">Gujarat</option>
                      </select>
                      <label htmlFor="delivery-state" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                        State
                      </label>
                      <ChevronDown className="absolute right-4 top-4.5 w-4 h-4 text-neutral-400 pointer-events-none" />
                    </div>

                    <div className="relative sm:col-span-1">
                      <input
                        required
                        type="text"
                        id="delivery-pin"
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="PIN Code"
                        className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 focus:outline-none focus:border-black pt-5 pb-2"
                      />
                      <label htmlFor="delivery-pin" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                        PIN Code
                      </label>
                    </div>
                  </div>

                  {/* Phone coordinates */}
                  <div className="relative">
                    <input
                      required
                      type="tel"
                      id="delivery-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contact Telephone"
                      className="w-full text-xs font-medium border border-neutral-300 rounded-lg p-3.5 pr-12 focus:outline-none focus:border-black pt-5 pb-2"
                    />
                    <label htmlFor="delivery-phone" className="absolute top-1.5 left-3.5 text-[9px] font-bold text-neutral-400 uppercase tracking-widest pointer-events-none">
                      Phone Number
                    </label>
                    <HelpCircle className="absolute right-4 top-4 text-neutral-400 w-4 h-4 hover:text-black cursor-pointer" title="Required for live courier coordination SMS alerts." />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-neutral-600 cursor-pointer select-none pt-2">
                    <input
                      type="checkbox"
                      checked={saveInfo}
                      onChange={(e) => setSaveInfo(e.target.checked)}
                      className="w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black rounded cursor-pointer accent-black"
                    />
                    <span>Save this information for rapid checkout next time</span>
                  </label>
                </div>
              </div>

              {/* SHIPPING METHOD SEGMENT */}
              <div className="space-y-4 text-left">
                <h3 className="text-base font-extrabold text-neutral-900 uppercase tracking-wider">
                  Shipping Method
                </h3>
                <div className="bg-neutral-50 rounded-xl border border-neutral-250 p-4.5 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <p className="font-extrabold text-neutral-950 uppercase">Express Dispatch Delivery</p>
                    <p className="text-neutral-400">Guaranteed delivery in 2-4 business days.</p>
                  </div>
                  <span className="font-black font-mono text-neutral-900">
                    {shippingFee === 0 ? "FREE" : `RS. ${shippingFee}`}
                  </span>
                </div>
              </div>

              {/* PAYMENT PIPELINES SEGMENT */}
              <div className="space-y-4 text-left">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900 uppercase tracking-wider">
                    Payment Gateway
                  </h3>
                  <p className="text-neutral-400 text-xs mt-0.5">All transactions are secured and fully encrypted.</p>
                </div>

                <div className="border border-neutral-250 rounded-xl overflow-hidden divide-y divide-neutral-200 bg-white">
                  
                  {/* CASHFREE (Cards, UPI, Int'l cards, Wallets) */}
                  <label className={`p-4.5 flex items-start gap-3.5 cursor-pointer transition-colors ${paymentMethod === "cashfree" ? "bg-neutral-50/50" : "hover:bg-neutral-50/20"}`}>
                    <input
                      type="radio"
                      name="payment-choice"
                      checked={paymentMethod === "cashfree"}
                      onChange={() => setPaymentMethod("cashfree")}
                      className="mt-1 w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black cursor-pointer accent-black"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <span className="font-extrabold text-neutral-950 uppercase">Cashfree Payments</span>
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="bg-white border border-neutral-200 px-1 py-0.5 rounded text-[8px] font-black uppercase tracking-wider text-neutral-500">UPI</span>
                          <span className="bg-white border border-neutral-200 px-1 py-0.5 rounded text-[8px] font-black uppercase tracking-wider text-neutral-500">Cards</span>
                          <span className="bg-white border border-neutral-200 px-1 py-0.5 rounded text-[8px] font-black uppercase tracking-wider text-neutral-500">Wallets</span>
                          <span className="bg-white border border-neutral-200 px-1 py-0.5 rounded text-[8px] font-black uppercase tracking-wider text-emerald-600 font-sans">+11</span>
                        </div>
                      </div>
                      <p className="text-neutral-400 leading-normal">
                        You will be redirected to secure Cashfree gateways (UPI, Credit Cards, Netbanking) to securely execute your purchase catalog.
                      </p>
                    </div>
                  </label>

                  {/* SNAPMINT (0% EMI) */}
                  <label className={`p-4.5 flex items-start gap-3.5 cursor-pointer transition-colors ${paymentMethod === "snapmint" ? "bg-neutral-50/50" : "hover:bg-neutral-50/20"}`}>
                    <input
                      type="radio"
                      name="payment-choice"
                      checked={paymentMethod === "snapmint"}
                      onChange={() => setPaymentMethod("snapmint")}
                      className="mt-1 w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black cursor-pointer accent-black"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="font-extrabold text-neutral-950 uppercase">Snapmint • 3-Month 0% EMI</span>
                        <span className="bg-amber-50 text-amber-700 font-extrabold border border-amber-250 px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider">NO CARD NEEDED</span>
                      </div>
                      <p className="text-neutral-400 leading-normal">
                        Enjoy instant credit approval up to RS. 1,00,000 for luxury streetwear coordinates. Prime 0% interest with zero hidden charges.
                      </p>
                    </div>
                  </label>

                  {/* CASH ON DELIVERY (COD) */}
                  <label className={`p-4.5 flex items-start gap-3.5 cursor-pointer transition-colors ${paymentMethod === "cod" ? "bg-neutral-50/50" : "hover:bg-neutral-50/20"}`}>
                    <input
                      type="radio"
                      name="payment-choice"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black cursor-pointer accent-black"
                    />
                    <div className="flex-1 text-xs">
                      <p className="font-extrabold text-neutral-950 uppercase mb-1">Cash on Delivery (COD)</p>
                      <p className="text-neutral-400 leading-normal">
                        Settle your total balance with hard cash directly to our courier executive at your doorstep.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* BILLING ADDRESS SEGMENT */}
              <div className="space-y-4 text-left">
                <h3 className="text-base font-extrabold text-neutral-900 uppercase tracking-wider">
                  Billing Address
                </h3>

                <div className="border border-neutral-250 rounded-xl overflow-hidden divide-y divide-neutral-200 bg-white">
                  <label className={`p-4 flex items-center gap-3 cursor-pointer ${billingSame ? "bg-neutral-50/50" : ""}`}>
                    <input
                      type="radio"
                      name="billing-choice"
                      checked={billingSame}
                      onChange={() => setBillingSame(true)}
                      className="w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black cursor-pointer accent-black"
                    />
                    <span className="text-xs font-semibold text-neutral-800">Same as delivery address</span>
                  </label>
                  <label className={`p-4 flex items-center gap-3 cursor-pointer ${!billingSame ? "bg-neutral-50/50" : ""}`}>
                    <input
                      type="radio"
                      name="billing-choice"
                      checked={!billingSame}
                      onChange={() => setBillingSame(false)}
                      className="w-4.5 h-4.5 border-neutral-300 text-neutral-950 focus:ring-black cursor-pointer accent-black"
                    />
                    <span className="text-xs font-semibold text-neutral-800">Use a different billing address</span>
                  </label>
                </div>
              </div>

              {/* ACTION: PAY NOW SUBMIT BUTTON on mobile inside form screen */}
              <div className="block lg:hidden pt-4 text-left">
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-neutral-950 text-white font-black py-4.5 rounded-xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg active:scale-[0.99]"
                >
                  Pay Now
                </button>
              </div>

            </form>

            {/* BOTTOM POLICY FOOTER */}
            <div className="border-t border-neutral-150 pt-8 flex flex-wrap justify-start items-center gap-x-6 gap-y-2.5 text-[11px] text-neutral-450 text-left">
              <span className="hover:text-black hover:underline cursor-pointer">Refund Policy</span>
              <span className="hover:text-black hover:underline cursor-pointer">Shipping Policy</span>
              <span className="hover:text-black hover:underline cursor-pointer">Privacy Policy</span>
              <span className="hover:text-black hover:underline cursor-pointer">Terms of Service</span>
            </div>

          </div>

          {/* RIGHT COLUMN: DUAL CATALOG SUMMARY LIST (40%) */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="sticky top-28 bg-neutral-50 rounded-2xl border border-neutral-250 p-6 space-y-6">
              
              <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-b border-neutral-200 pb-3">
                Order Content Summary ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
              </h3>

              {/* Cart checklist items with exact count */}
              <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 no-scrollbar">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center gap-4 text-xs">
                    <div className="relative shrink-0 select-none">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-18 object-cover rounded-lg border border-neutral-200 bg-white"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-neutral-950 uppercase truncate leading-snug">{item.product.name}</h4>
                      <p className="text-[10px] text-neutral-400 font-medium">Size Fits: {item.selectedSize}</p>
                    </div>
                    <span className="font-extrabold text-neutral-900 font-mono">
                      RS. {(item.product.price * item.quantity).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                ))}
              </div>

              <hr className="border-neutral-200" />

              {/* Promo input codes validations */}
              <div className="space-y-2">
                <span className="text-[10px] font-black text-neutral-400 tracking-wider block uppercase">
                  Apply Discount Promo
                </span>
                
                {activeDiscount ? (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-between border border-emerald-250 text-xs font-bold">
                    <span>COUPON {activeDiscount} INSTALLED</span>
                    <button onClick={handleRemovePromo} className="text-red-600 underline text-[10px] font-extrabold uppercase">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER PROMOCODE"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                      className="flex-1 text-xs border border-neutral-350 rounded px-3 py-2 uppercase placeholder:text-neutral-400 focus:outline-none focus:border-black font-semibold bg-white"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-black text-white text-[11.5px] font-bold px-4 rounded hover:bg-neutral-900 transition-colors uppercase tracking-widest cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {promoError && <p className="text-[10px] text-red-500 font-bold">{promoError}</p>}
                
                <p className="text-[9.5px] text-neutral-400">
                  Try promo code **XPECTRANEW** for 10% off or **VIPMEMBERS** for 15% VIP discount.
                </p>
              </div>

              <hr className="border-neutral-200" />

              {/* Final calculation lines breakdown */}
              <div className="space-y-2 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Bag Value Subtotal</span>
                  <span className="font-extrabold text-neutral-900 font-mono">RS. {itemsSubtotal.toLocaleString("en-IN")}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated GST (5%)</span>
                  <span className="font-extrabold text-neutral-900 font-mono">RS. {estimatedTax.toLocaleString("en-IN")}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Shipping Fees</span>
                  <span className="font-extrabold text-neutral-900 font-mono">
                    {shippingFee === 0 ? <span className="text-emerald-600 uppercase">FREE</span> : `RS. ${shippingFee}.00`}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Applied Promocode Discount</span>
                    <span className="font-mono">-RS. {discountAmount.toLocaleString("en-IN")}.00</span>
                  </div>
                )}

                <div className="border-t border-neutral-200 pt-3 flex justify-between font-black text-neutral-900 text-sm uppercase tracking-wider">
                  <span>Total Due</span>
                  <span className="text-xl font-mono">RS. {grandTotal.toLocaleString("en-IN")}.00</span>
                </div>
              </div>

              {/* Primary action submit inside desktop segment */}
              <button
                onClick={(e) => {
                  handleSubmitPay(e as any);
                }}
                className="w-full bg-black hover:bg-neutral-950 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg hover:shadow-xl active:scale-[0.99] cursor-pointer"
              >
                Pay Now RS. {grandTotal.toLocaleString("en-IN")}.00
              </button>

              <div className="pt-2 text-[10.5px] text-neutral-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
                <span>Encrypted 256-bit Secure Gateway Pipelines</span>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
