import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function HowWeWorkPricing() {
  return (
    <section id="typical-engagement" className="border-b border-brand-100 bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Typical engagement"
            title="Starting rates, then a written quote"
            description="These figures match our Clutch and GoodFirms listings. They are a floor, not a package. The final quote comes after a call."
          />
        </Reveal>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          <Reveal as="li" className="rounded-2xl border border-brand-100 bg-brand-50/70 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Hourly work</p>
            <p className="font-display mt-3 text-2xl font-bold text-brand-900">From $25/hr</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-600">
              For scoped hours, extra capacity, or work that does not fit a fixed project. The hourly rate starts at
              $25. The final quote depends on the skill mix and the hours agreed after a call.
            </p>
          </Reveal>
          <Reveal as="li" delay={0.04} className="rounded-2xl border border-brand-100 bg-brand-50/70 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Projects</p>
            <p className="font-display mt-3 text-2xl font-bold text-brand-900">From $1,000</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-600">
              Projects start from $1,000. A small site, a first automation, or a tightly scoped build can sit near
              that floor. Larger products and campaigns cost more. The final quote follows a call.
            </p>
          </Reveal>
          <Reveal as="li" delay={0.08} className="rounded-2xl border border-brand-100 bg-brand-50/70 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Discovery or pilot</p>
            <p className="font-display mt-3 text-2xl font-bold text-brand-900">Paid first step</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-600">
              If the brief is unclear, we can run a paid discovery or a short pilot before a full build. Scope and
              fee for that first step are agreed on the call, then written down.
            </p>
          </Reveal>
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-brand-600">
          Share the goal on{" "}
          <Link href="/contact/" className="font-semibold text-accent-700 hover:underline">
            the contact page
          </Link>{" "}
          or WhatsApp. We reply with next steps and a written quote. Nothing here is a fixed public package.
        </p>
      </div>
    </section>
  );
}
