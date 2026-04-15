"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
type NavLinks = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};
const navLinks: NavLinks[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/UI-components/shop",
    dropdown: [
      { label: "shop", href: "/UI-Components/shop" },
      { label: "shop Details", href: "/UI-Components/shop?id=1" },
    ],
  },
  {
    label: "Pages",
    href: "#",
    dropdown: [
      { label: "Cart", href: "/UI-Components/Pages/Cart" },
      { label: "Wishlist", href: "/UI-Components/Pages/wishlist" },
      { label: "Checkout", href: "/UI-Components/Pages/checkout" },
      { label: "Account", href: "/UI-Components/Pages/account" },
    ],
  },
  {
    label: "Blog",
    href: "#",
    dropdown: [
      { label: "Blog", href: "/UI-components/Blogs" },
      { label: "Blog Details", href: "/UI-Components/Blogs/blogDetails?id=1" },
    ],
  },
  {
    label: "Contact",
    href: "/UI-components/Pages/contact",
    dropdown: [{ label: "Contact Us", href: "/UI-components/Pages/contact" }],
  },
];
export default function Bottomnav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>(
    {}
  );
  const [isFixed, setIsFixed] = useState(false);
  const toggleDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({ ...prev, [label]: !prev[label] }));
  };
  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <div
      className={`w-full bg-white shadow-sm transition-all duration-500 ${
        isFixed ? "fixed top-0 left-0 z-50 fixed-nav" : ""
      }`}>
      <div className="flex items-center justify-between px-[8%] lg:px-[12%] text-gray-700">
        <Link
          href="/"
          className={`text-3xl font-bold Merienda text-black hidden ${
            isFixed ? "lg:flex" : "hidden"
          }`}>
          {" "}
          Electra <span className="text-[var(--prim-color)]">Hub</span>
        </Link>
        <nav className="hidden lg:flex space-x-6 menu-link relative">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative group z-[9999]">
                <Link href={link.href} className="flex items-center gap-1">
                  {link.label} <i className="ri-arrow-down-s-line "></i>
                </Link>
                <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl p-2 border border-gray-100 rounded-lg min-w-[150px] ">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2 rounded-md hover:bg-[var(--prim-light)] transition-all">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        <button className="nav-button cursor-pointer font-bold bg-[var(--prim-color)] text-white p-3 hidden  lg:flex">
          <i className="bi bi-telephone pe-2 text-xl ">01-234-567-890</i>
        </button>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items center justify-between gap-4  w-full py-5">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-2xl focus:outline-none">
            <div className="flex items-center gap-x-5">
              <i className="ri-menu-line"></i>
            </div>
          </button>
          <div className="flex lg:hidden items-center space-x-6">
            {/* Wishlist */}
            <button className="relative cursor-pointer">
              <Link href="/UI-Components/Pages/wishlist">
                <i className="bi bi-heart text-gray-600 text-xl hover:text-[var(--prim-col)]"></i>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[var(--prim-color)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </button>
            {/* Cart */}
            <button className="relative cursor-pointer">
              <Link href="/UI-Components/Pages/wishlist">
                <i className="bi bi-cart text-gray-600 text-xl hover:text-[var(--prim-col)]"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[var(--prim-color)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </button>
          </div>
        </div>
      </div>
      {/*Mobile Menu */}
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-md border-t border-gray-200 overflow-hidden transition-all duration-500">
          <nav className="flex flex-col space-y-1 px-[4%] py-3">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="flex flex-col">
                  {/* Dropdown toggle button */}
                  <button
                    className="flex justify-between items-center w-full px-2 py-2 font-medium text-gray-700"
                    onClick={() => toggleDropdown(link.label)}>
                    {link.label}
                    <i
                      className={`ri-arrow-down-s-line transition-transform duration-300 ${
                        openDropdowns[link.label] ? "rotate-180" : ""
                      }`}></i>
                  </button>

                  <div
                    className={`transition-all duration-500 overflow-hidden ${
                      openDropdowns[link.label] ? "max-h-96" : "max-h-0"
                    }`}>
                    {/* Dropdown content */}
                    <div className="flex flex-col p-2 space-y-2 bg-[var(--prim-light)]">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="px-2 py-1 bg-white rounded-md hover:bg-gray-100"
                          onClick={() => setMobileMenuOpen(false)} // Close menu on click
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Non-dropdown links
                <a
                  href={link.href}
                  key={link.label}
                  className="block px-2 py-2 font-medium rounded-md hover:bg-gray-100">
                  {link.label}
                </a>
              )
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
