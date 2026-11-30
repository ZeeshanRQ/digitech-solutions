import { HomeAboutIntro } from "@/components/home-about-intro";
import { IntroFlowLoops } from "@/components/decor/intro-flow-loops";

/** Teal band: About intro with flowing curves (services section continues below on the same tint) */
export function HomeTealBand() {
  return (
    <div className="relative overflow-hidden border-y border-accent-200/30 bg-gradient-to-b from-[#e8f6f9] via-[#f0fafb] to-[#eaf8fa]">
      <IntroFlowLoops className="z-0 opacity-90" />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 0% 30%, rgba(34,211,238,0.14), transparent), radial-gradient(ellipse 55% 45% at 100% 55%, rgba(6,182,212,0.11), transparent)",
        }}
      />
      <HomeAboutIntro nested />
    </div>
  );
}