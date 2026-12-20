import Link from "next/link";
import { Button } from "@/components/ui/button";
import ScrollFadeIn from "./ScrollFadeIn";

export default function CTASection() {
  return (
    <section className="py-[120px] text-center bg-[#0c0a09]">
      <div className="max-w-[1200px] mx-auto px-6">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold leading-tight mb-4 tracking-tight max-sm:text-[1.6rem]">
            Stop re-typing
            <br />
            <span className="text-amber-400">what you already solved.</span>
          </h2>
          <p className="text-base text-[#a8a29e] max-w-[520px] mx-auto mb-8 leading-relaxed">
            Cache the snippet, prompt or command once — then find it in seconds, every time after.
          </p>
          <Button asChild size="lg" className="bg-amber-500 text-black font-semibold border-0 hover:bg-amber-400 px-8 py-3 text-base hover:opacity-90 hover:-translate-y-0.5 transition-all">
            <Link href={process.env.NEXT_PUBLIC_DEMO_MODE === "true" ? "/dashboard" : "/register"}>
              {process.env.NEXT_PUBLIC_DEMO_MODE === "true" ? "Open the demo dashboard" : "Get Started Free"}
            </Link>
          </Button>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
