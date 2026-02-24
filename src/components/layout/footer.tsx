import Link from "next/link";
import { Gem } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-amber-900/20 bg-black text-amber-100/80">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="flex items-center gap-2">
            <Gem className="h-8 w-8 text-amber-500" />
            <span className="text-xl font-semibold text-white">Luxe Jewels</span>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products?category=gold" className="hover:text-amber-400 transition-colors">
                  Gold Jewellery
                </Link>
              </li>
              <li>
                <Link href="/products?category=silver" className="hover:text-amber-400 transition-colors">
                  Silver Jewellery
                </Link>
              </li>
              <li>
                <Link href="/products?category=diamond" className="hover:text-amber-400 transition-colors">
                  Diamond Jewellery
                </Link>
              </li>
              <li>
                <Link href="/rates" className="hover:text-amber-400 transition-colors">
                  Live Rates
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-amber-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-amber-400 transition-colors">
                  Shipping
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Admin</h4>
            <Link href="/admin" className="hover:text-amber-400 transition-colors text-sm">
              Admin Dashboard
            </Link>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <p className="text-sm">+91 98765 43210</p>
            <p className="text-sm">support@luxejewels.com</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-amber-900/20 text-center text-sm text-amber-100/60">
          © {new Date().getFullYear()} Luxe Jewels. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
