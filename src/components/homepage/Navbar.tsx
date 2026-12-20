"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FolderOpen, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "bg-[#0c0a09]/92 border-b border-white/10"
          : "bg-[#0c0a09]/60 border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-[#f5f0e8]">
          <FolderOpen className="size-7 text-amber-400" />
          <span className="font-mono">devcache<span className="text-amber-400">_</span></span>
        </Link>

        <div className="hidden md:flex gap-8">
          <a href="/#features" className="text-sm font-medium text-[#a8a29e] hover:text-[#f5f0e8] transition-colors">
            Features
          </a>
          <a href="/#pricing" className="text-sm font-medium text-[#a8a29e] hover:text-[#f5f0e8] transition-colors">
            Pricing
          </a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" asChild className="border-[#292524] text-[#a8a29e] hover:text-[#f5f0e8] hover:border-[#a8a29e] bg-transparent">
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild className="bg-amber-500 text-black font-semibold border-0 hover:bg-amber-400 hover:opacity-90">
            <Link href="/register">Get Started</Link>
          </Button>
        </div>

        <button
          className="md:hidden text-[#f5f0e8] p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden flex flex-col gap-2 px-6 pb-6 border-t border-[#292524]">
          <a
            href="/#features"
            className="text-[#a8a29e] text-sm py-2"
            onClick={() => setMobileOpen(false)}
          >
            Features
          </a>
          <a
            href="/#pricing"
            className="text-[#a8a29e] text-sm py-2"
            onClick={() => setMobileOpen(false)}
          >
            Pricing
          </a>
          <Button variant="outline" asChild className="border-[#292524] text-[#a8a29e] hover:text-[#f5f0e8] bg-transparent mt-1 justify-center">
            <Link href="/sign-in" onClick={() => setMobileOpen(false)}>Sign In</Link>
          </Button>
          <Button asChild className="bg-amber-500 text-black font-semibold border-0 hover:bg-amber-400 justify-center">
            <Link href="/register" onClick={() => setMobileOpen(false)}>Get Started</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
