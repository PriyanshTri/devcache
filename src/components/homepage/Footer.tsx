import { FolderOpen } from "lucide-react";
import Link from "next/link";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Demo dashboard", href: "/dashboard" },
  ],
  Project: [
    { label: "GitHub", href: "https://github.com/PriyanshTri/devcache" },
    { label: "Portfolio", href: "https://priyanshtripathi.tech" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#292524] pt-16 pb-8 bg-[#0c0a09]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-12 mb-12 max-md:grid-cols-2 max-md:gap-8 max-sm:grid-cols-1">
          {/* Brand */}
          <div className="max-md:col-span-2 max-sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-[#f5f0e8] mb-3">
              <FolderOpen className="size-6 text-amber-400" />
              <span className="font-mono">devcache<span className="text-amber-400">_</span></span>
            </Link>
            <p className="text-sm text-[#a8a29e] max-w-[280px] leading-relaxed">
              A personal cache for snippets, prompts, commands, notes and links — built by Priyansh Tripathi.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5f0e8] mb-1">
                {title}
              </h4>
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#a8a29e] hover:text-[#f5f0e8] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-[#292524] pt-6 text-center">
          <p className="text-sm text-[#78716c]">
            &copy; {new Date().getFullYear()} DevCache. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
