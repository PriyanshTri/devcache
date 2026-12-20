"use client";

import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChaosAnimation from "./ChaosAnimation";
import DashboardPreview from "./DashboardPreview";
import ScrollFadeIn from "./ScrollFadeIn";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-[120px] pb-20 max-md:px-5 max-md:pt-[100px] max-md:pb-[60px] text-center bg-[#0c0a09]">
      <ScrollFadeIn className="max-w-[720px] mb-16">
        <p className="font-mono text-sm text-amber-400 mb-5">
          {"// snippets · prompts · commands · notes · links"}
        </p>
        <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.15] mb-5 tracking-tight max-sm:text-[1.8rem]">
          Your best code,
          <br />
          <span className="text-amber-400">cached.</span>
        </h1>
        <p className="text-lg text-[#a8a29e] max-w-[560px] mx-auto mb-8 leading-relaxed max-sm:text-base">
          The hook you wrote last month, the prompt that actually worked, the shell
          command you keep googling — save it once in DevCache and pull it back in
          seconds with Cmd+K, instead of digging through chat history and old repos.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg" className="bg-amber-500 text-black font-semibold border-0 hover:bg-amber-400 px-8 py-3 text-base hover:opacity-90 hover:-translate-y-0.5 transition-all">
            <Link href={process.env.NEXT_PUBLIC_DEMO_MODE === "true" ? "/dashboard" : "/register"}>
              {process.env.NEXT_PUBLIC_DEMO_MODE === "true" ? "Open the demo dashboard" : "Get Started Free"}
            </Link>
          </Button>
          <Button variant="outline" asChild size="lg" className="border-[#292524] text-[#a8a29e] hover:text-[#f5f0e8] hover:border-[#a8a29e] bg-transparent px-8 py-3 text-base">
            <a href="#features">See what's inside</a>
          </Button>
        </div>
      </ScrollFadeIn>

      <ScrollFadeIn className="flex items-center gap-8 w-full max-w-[960px] max-md:flex-col max-md:gap-6">
        {/* Chaos side */}
        <div className="flex-1 max-md:w-full">
          <span className="block text-center text-xs text-[#78716c] mb-3 uppercase tracking-widest font-semibold">
            scattered everywhere
          </span>
          <ChaosAnimation />
        </div>

        {/* Arrow */}
        <div className="shrink-0 text-[#78716c]" style={{ animation: "pulse-arrow 2s ease-in-out infinite" }}>
          <ArrowRight className="size-12 max-md:hidden" />
          <ArrowDown className="size-12 md:hidden" />
        </div>

        {/* Dashboard side */}
        <div className="flex-1 max-md:w-full">
          <span className="block text-center text-xs text-[#78716c] mb-3 uppercase tracking-widest font-semibold">
            one cache
          </span>
          <DashboardPreview />
        </div>
      </ScrollFadeIn>
    </section>
  );
}
