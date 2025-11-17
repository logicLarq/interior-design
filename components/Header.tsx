"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const menuItems = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blog" }
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo/Brand - Left on mobile, Center on desktop */}
            <Link
              href="/"
              className="flex items-center gap-2 md:absolute md:left-1/2 md:transform md:-translate-x-1/2"
              onClick={closeMenu}
            >
              <div className="h-8 w-8 md:h-10 md:w-10 rounded-full border-2 border-zinc-900"></div>
              <span className="text-lg md:text-xl font-bold text-zinc-900">Brand</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 w-full justify-center">
              <div className="flex items-center gap-8">
                <Link
                  href="/about"
                  className="text-base font-semibold text-zinc-900 hover:text-amber-700 transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className="text-base font-semibold text-zinc-900 hover:text-amber-700 transition-colors"
                >
                  Services
                </Link>
              </div>

              {/* Spacer for centered logo */}
              <div className="w-32"></div>

              <div className="flex items-center gap-8">
                <Link
                  href="/contact"
                  className="text-base font-semibold text-zinc-900 hover:text-amber-700 transition-colors"
                >
                  Contact
                </Link>
                <Link
                  href="/blog"
                  className="text-base font-semibold text-zinc-900 hover:text-amber-700 transition-colors"
                >
                  Blog
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span
                  className="w-full h-0.5 bg-zinc-900 rounded-full"
                  animate={isMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="w-full h-0.5 bg-zinc-900 rounded-full"
                  animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="w-full h-0.5 bg-zinc-900 rounded-full"
                  animate={isMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-16 right-0 bottom-0 w-64 bg-white z-40 md:hidden shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <nav className="flex flex-col p-6 gap-2">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="block py-3 px-4 text-lg font-semibold text-zinc-900 hover:bg-amber-50 hover:text-amber-700 rounded-lg transition-colors"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Divider */}
                <div className="my-4 border-t border-zinc-200"></div>

                {/* Additional Mobile Menu Items */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link
                    href="/"
                    className="block py-3 px-4 text-base text-zinc-700 hover:bg-amber-50 hover:text-amber-700 rounded-lg transition-colors"
                    onClick={closeMenu}
                  >
                    Home
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
