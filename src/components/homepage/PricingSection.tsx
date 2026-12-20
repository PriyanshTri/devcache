"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollFadeIn from "./ScrollFadeIn";

const FREE_FEATURES = [
  { text: "50 items", included: true },
  { text: "3 collections", included: true },
  { text: "Snippets, Prompts, Commands, Notes, Links", included: true },
  { text: "Basic search", included: true },
  { text: "File & Image uploads", included: false },
  { text: "AI features", included: false },
];

const PRO_FEATURES = [
  "Unlimited items",
  "Unlimited collections",
  "All item types including Files & Images",
  "AI auto-tagging & summaries",
  "\u201CExplain This Code\u201D",
  "AI Prompt Optimizer",
  "Data export (JSON/ZIP)",
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-[120px] text-center bg-[#0c0a09]">
      <div className="max-w-[1200px] mx-auto px-6">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold leading-tight mb-4 tracking-tight max-sm:text-[1.6rem]">
            Simple, Transparent
            <br />
            <span className="text-amber-400">
              Pricing
            </span>
          </h2>
        </ScrollFadeIn>
        <ScrollFadeIn>
          <p className="text-base text-[#a8a29e] max-w-[520px] mx-auto mb-10 leading-relaxed">
            Start free. Upgrade when you need more power.
          </p>
        </ScrollFadeIn>

        {/* Dev Mode Warning Banner */}
        <ScrollFadeIn>
          <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 max-w-[720px] mx-auto mb-10 text-left">
            <TriangleAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-400">Development Mode — Do Not Pay</p>
              <p className="text-sm text-amber-400/80 mt-0.5">
                This app is currently in development. Payments are not processed.
                Please <strong>do not enter real card details</strong>.
              </p>
            </div>
          </div>
        </ScrollFadeIn>

        {/* Toggle */}
        <ScrollFadeIn>
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-[#f5f0e8]" : "text-[#a8a29e]"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-12 h-7 bg-[#1c1917] border border-[#292524] rounded-full relative cursor-pointer transition-colors"
              aria-label="Toggle billing period"
            >
              <span
                className={`absolute top-[3px] left-[3px] w-5 h-5 rounded-full transition-all duration-200 ${
                  isYearly ? "translate-x-5 bg-[#22c55e]" : "translate-x-0 bg-[#a8a29e]"
                }`}
              />
            </button>
            <span className={`text-sm font-medium transition-colors ${isYearly ? "text-[#f5f0e8]" : "text-[#a8a29e]"}`}>
              Yearly{" "}
              <span className="inline-block bg-amber-500/15 text-amber-400 text-[0.7rem] font-bold px-2 py-0.5 rounded-lg ml-1">
                Save 25%
              </span>
            </span>
          </div>
        </ScrollFadeIn>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-6 max-w-[720px] mx-auto max-md:grid-cols-1">
          {/* Free */}
          <ScrollFadeIn>
            <div className="bg-[#141110] border border-[#292524] rounded-xl p-10 text-left transition-all duration-300 hover:-translate-y-1 max-sm:p-8">
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2 text-[#f5f0e8]">Free</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight max-sm:text-4xl text-[#f5f0e8]">$0</span>
                  <span className="text-sm text-[#a8a29e]">/month</span>
                </div>
                <p className="text-sm text-[#a8a29e] mt-1">Perfect for getting started</p>
              </div>
              <ul className="flex flex-col gap-3.5 mb-8">
                {FREE_FEATURES.map((f) => (
                  <li
                    key={f.text}
                    className={`flex items-center gap-2.5 text-sm ${
                      f.included ? "text-[#a8a29e]" : "text-[#78716c]"
                    }`}
                  >
                    {f.included ? (
                      <Check className="size-[18px] text-[#22c55e] shrink-0" strokeWidth={2.5} />
                    ) : (
                      <X className="size-[18px] text-[#78716c] shrink-0" />
                    )}
                    {f.text}
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="w-full border-[#292524] text-[#a8a29e] hover:text-[#f5f0e8] hover:border-[#a8a29e] bg-transparent">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </ScrollFadeIn>

          {/* Pro */}
          <ScrollFadeIn>
            <div className="bg-[#141110] border border-amber-500 rounded-xl p-10 text-left relative transition-all duration-300 hover:-translate-y-1 max-sm:p-8">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                Most Popular
              </span>
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2 text-[#f5f0e8]">Pro</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight max-sm:text-4xl text-[#f5f0e8]">
                    {isYearly ? "$6" : "$8"}
                  </span>
                  <span className="text-sm text-[#a8a29e]">
                    {isYearly ? "/month (billed $72/yr)" : "/month"}
                  </span>
                </div>
                <p className="text-sm text-[#a8a29e] mt-1">For serious developers</p>
              </div>
              <ul className="flex flex-col gap-3.5 mb-8">
                {PRO_FEATURES.map((text) => (
                  <li key={text} className="flex items-center gap-2.5 text-sm text-[#a8a29e]">
                    <Check className="size-[18px] text-[#22c55e] shrink-0" strokeWidth={2.5} />
                    {text}
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full bg-amber-500 text-black font-semibold border-0 hover:bg-amber-400 hover:opacity-90">
                <Link href="/register">Start Free Trial</Link>
              </Button>
            </div>
          </ScrollFadeIn>
        </div>
      </div>
    </section>
  );
}
