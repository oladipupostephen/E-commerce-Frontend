"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Middlenav() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const loadCounts = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const uniqueCart = new Set(cart.map((item: any) => item.id));
      const uniqueWishlist = new Set(wishlist.map((item: any) => item.id));
      setCartCount(uniqueCart.size);
      setWishlistCount(uniqueWishlist.size);
    };
    loadCounts();
    window.addEventListener("storageUpdate", loadCounts);
    return () => window.removeEventListener("storageUpdate", loadCounts);
  });
  return (
    <>
      <div className="w-full border-b border-gray-300 relative">
        <div className="flex items-center justify-between py-5 px-[8%] lg:px-[12%]">
          {/* Logo Section */}
          <Link href="#" className="text-3xl font-bold merienda text-black">
            Electra <span className="text-[var(--prim-color)]">Hub</span>
          </Link>
          {/* Search Bar */}
          <div className="flex-1 ms-6 mx-0 lg:mx-6 max-w-xl relative hidden lg:flex">
            <input
              type="text"
              placeholder="Search for a product or brand"
              className="flex-1 border px-3 py-2 rounded-s-lg border-gray-400 outline-none"
            />
            <button className="bg-[var(--prim-color)] text-white px-3 rounded-r-2xl cursor-pointer">
              <i className="bi bi-search"></i>
            </button>
            {/* Location Dropdown */}
            <div className="hidden lg:flex text-sm ms-5 bg-white items-center ps-4 rounded-lg border border-gray-400">
              <i className="bi bi-geo-alt text-lg text-[var(--prim-color)]"></i>
              <select
                name="location"
                className="px-3 rounded-r-lg text-[var(--prim-color)] font-semibold focus:border-[var(--prim-color)] appearance-none cursor-pointer outline-none bg-transparent border-l border-gray-400"
                defaultValue="New York">
                <option value="">New York</option>
                <option value="">Los Angeles</option>
                <option value="">Chicago</option>
                <option value="">Houston</option>
                <option value="">Miami</option>
                <option value="">Philadelphia</option>
              </select>
            </div>
          </div>
          {/* Wishlist Cart */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Wishlist */}
            <Link href="/UI-components/Pages/wishlist" className="relative">
              <i className="bi bi-heart text-gray-600 text-xl hover:text-[var(--prim-color)]  transition-all"></i>
              <span className="absolute -top-2 -right-2 bg-[var(--prim-color)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                2
              </span>
            </Link>

            {/* Cart */}
            <Link href="/UI-components/Pages/wishlist" className="relative">
              <i className="bi bi-cart text-gray-600 text-xl hover:text-[var(--prim-color)]  transition-all"></i>
              <span className="absolute -top-2 -right-2 bg-[var(--prim-color)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                2
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
