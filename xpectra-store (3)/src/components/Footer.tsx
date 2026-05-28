import { Facebook, Instagram, ShieldCheck, Truck, RefreshCw, CreditCard } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 text-xs md:text-sm pt-14 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Top badges grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-gray-900 text-left">
          <div className="flex gap-3">
            <div className="p-2.5 bg-gray-900/50 text-brand-red rounded-lg h-10 w-10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-white text-xs uppercase tracking-wider">SECURE PAYMENTS</p>
              <p className="text-[11px] text-gray-500 mt-0.5">100% Encrypted SSL checkout gateways</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2.5 bg-gray-900/50 text-brand-red rounded-lg h-10 w-10 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-white text-xs uppercase tracking-wider">FREE DELIVERY</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Deducted on orders above ₹999</p>
            </div>
          </div>

          <div className="flex gap-3 border-t md:border-t-0 border-gray-900 pt-4 md:pt-0">
            <div className="p-2.5 bg-gray-900/50 text-brand-red rounded-lg h-10 w-10 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-white text-xs uppercase tracking-wider">EASY RETURNS</p>
              <p className="text-[11px] text-gray-500 mt-0.5">7-Day pick-up hassle free return window</p>
            </div>
          </div>

          <div className="flex gap-3 border-t md:border-t-0 border-gray-900 pt-4 md:pt-0">
            <div className="p-2.5 bg-gray-900/50 text-brand-red rounded-lg h-10 w-10 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-white text-xs uppercase tracking-wider">GENUINE PRODUCTS</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Officially licensed pop-culture apparel</p>
            </div>
          </div>
        </div>

        {/* Links grid columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 py-12 text-left">
          
          <div>
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4">NEED HELP</h4>
            <ul className="space-y-2 text-[11px] font-semibold tracking-wide text-gray-500">
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Contact Us</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Track Order</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Returns & Refunds</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">FAQs</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">My Account</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4">COMPANY</h4>
            <ul className="space-y-2 text-[11px] font-semibold tracking-wide text-gray-500">
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">About Us</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Careers</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Our Stores</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Sitemap</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Collaborations</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4">MORE INFO</h4>
            <ul className="space-y-2 text-[11px] font-semibold tracking-wide text-gray-500">
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">T&C</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Privacy Policy</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Xpectra VIP Terms</span></li>
              <li><span className="hover:text-brand-red cursor-pointer transition-colors">Size Guide</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4">STORE LOCATIONS</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed font-semibold">
              <span className="text-white font-bold block mb-1">Kolkata Flagship Hub:</span>
              42, Vivekananda Road, Girish Park N,<br />
              near Haryana Bhavan, Kolkata, West Bengal 700007
            </p>
            <div className="mt-4 flex gap-3 text-white">
              <span className="p-2 bg-gray-900 hover:bg-brand-red cursor-pointer transition-all rounded" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </span>
              <span className="p-2 bg-gray-900 hover:bg-brand-red cursor-pointer transition-all rounded" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
