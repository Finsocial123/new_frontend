"use client";

import React, { startTransition, useState } from "react";
import "../styles/globals.css";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Zap,
  Mail,
  Briefcase,
  TrendingUp,
  Package,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CombinedHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Product", path: "/products" },
    { name: "Hind AI", path: "*" },
    { name: "Investor", path: "/investor" },
    { name: "Plug AI", path: "/plugAi" },
    { name: "Career", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  const handleMenuClick = (path: string) => {
    // Close menu
    setIsOpen(false);

    // If it's a section scroll link like "#about"
    if (path.startsWith("#")) {
      const el = document.querySelector(path);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    // Real Next.js navigation
    startTransition(() => {
      router.push(path);
    });
  };

  return (
    <>
      {/* ----------------- 🔥 Floating Header Row ----------------- */}
      <header
        aria-label="site header"
        className="fixed top-0 left-0 w-full flex justify-between items-center px-4 md:px-8 pt-3 z-[60] pointer-events-none"
      >
        {/* Left Section: Logo + Menu Button */}
        <div className="flex items-center gap-3 pointer-events-auto">
          {/* Menu Toggle Button (NOW beside FINSOCIAL) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Toggle menu"
          >
            <Menu className="w-4 h-4 text-white" />
          </button>
          {/* Logo */}
          <div
            className={`text-white text-sm md:text-base font-bold leading-tight ${
              isOpen ? "translate-x-[41rem]" : "translate-x-0"
            }  duration-300 transition-all`}
          >
            FINSOCIAL
          </div>
        </div>

        {/* Right Section: Get Started */}
        <Link href="/signup" className="fancy-btn pointer-events-auto">
          <div className="button-outer ">
            <div className="button-inner">
              <span>Get Started</span>
            </div>
          </div>
        </Link>
      </header>

      {/* ----------------- 🔥 Navbar Menu (Opens From Left) ----------------- */}
      <nav className="fixed top-3 left-8 z-[70]">
        {/* Desktop Horizontal Menu */}
        <div
          className={`hidden md:flex absolute top-0 left-0 items-center gap-2  rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl transition-all duration-500 ease-out ${
            isOpen
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 -translate-x-4 pointer-events-none"
          }`}
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full zoom-in-50 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Toggle menu"
          >
            <X className="w-4 h-4 text-white" />
          </button>
          {menuItems.map((item, index) => (
            <button
              key={item.name}
              onClick={() => handleMenuClick(item.path)}
              // className="group flex items-center gap-2 px-4 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300" shadow-[0_0_15px_rgba(255,255,255,1)]
              className=" flex items-center gap-2 px-4 py-2 rounded-full text-white/70  "
              style={{
                animation: isOpen
                  ? `fadeIn 0.3s ease-out ${index * 0.05}s both`
                  : "none",
              }}
            >
              <div className="absolute inset-0 rounded-full transition-all duration-500 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] hover:scale-[0.8] hover:bg-white/5"></div>
              <span className="text-sm font-medium whitespace-nowrap">
                {item.name}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile Vertical Menu */}
        <div
          className={`md:hidden absolute top-2 left-0 flex flex-col gap-2 px-3 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl transition-all duration-500 ease-out ${
            isOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          {menuItems.map((item, index) => (
            <button
              key={item.name}
              onClick={() => handleMenuClick(item.path)}
              className="group flex items-center gap-3 px-4 py-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
              style={{
                animation: isOpen
                  ? `fadeIn 0.3s ease-out ${index * 0.05}s both`
                  : "none",
              }}
            >
              <span className="text-sm font-medium whitespace-nowrap">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}
