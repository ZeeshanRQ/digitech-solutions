import type { CaseStudy } from "@/lib/case-studies";
import { visibleCaseResults } from "@/lib/case-study-utils";
import { CtaButton } from "@/components/cta-button";
import { GlassCard } from "@/components/glass-card";
import { BrowserWindowMockup } from "@/components/browser-window-mockup";
import { Reveal } from "@/components/motion/reveal";
import { caseCovers } from "@/lib/media";

const deliverableChips = ["Service-led sitemap", "WhatsApp lead flow", "Mobile-first build"];

type HomeFeaturedCaseStudyProps = {
  study: CaseStudy;
};

export function HomeFeaturedCaseStudy({ study }: HomeFeaturedCaseStudyProps) {
  const cover = caseCovers[study.slug];

  return (
    <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50/80 to-white">
      <div className="section-pad mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Case study</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">{study.title}</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-brand-600 sm:text-base">{study.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-800">
                  {study.client}
                </span>
                <span className="rounded-full border border-brand-200 bg-brand-100/80 px-3 py-1 text-xs text-brand-600">
                  {study.industry}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key deliverables">
                {deliverableChips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-800 ring-1 ring-accent-400/25"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <CtaButton href={`/portfolio/${study.slug}`} variant="primary">
                  Read the case study
                </CtaButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            {cover ? (
              <BrowserWindowMockup
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                className="w-full"
              />
            ) : null}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <PsrCard label="Problem" body={study.challenge} />
          <PsrCard label="Solution" body={study.solution} />
          <PsrCard label="Result" bullets={visibleCaseResults(study.results)} />
        </div>
      </div>
    </section>
  );
}

function PsrCard({ label, body, bullets }: { label: string; body?: string; bullets?: string[] }) {
  return (
    <Reveal>
      <GlassCard hover={false} className="h-full p-5 !bg-white/95">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">{label}</p>
        {body ? <p className="mt-2 text-sm leading-relaxed text-brand-700">{body}</p> : null}
        {bullets && bullets.length > 0 ? (
          <ul className="mt-2 space-y-1.5 text-sm text-brand-700">
            {bullets.map((b) => (
              <li key={b} className="flex gap-2 leading-relaxed">
                <span className="text-accent-600" aria-hidden>
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        ) : null}
      </GlassCard>
    </Reveal>
  );
}