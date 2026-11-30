import { howWeWorkProcess } from "@/lib/how-we-work-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function HowWeWorkProcess() {
  return (
    <section id="how-we-work-process" className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <SectionHeading
          eyebrow="Process"
          title="From first message to launch and beyond"
          description="A simple timeline you can follow — no mystery phases."
          align="center"
        />
      </Reveal>
      <ol className="relative mt-12 grid gap-8 lg:grid-cols-5">
        {howWeWorkProcess.map((step, i) => (
          <Reveal key={step.step} delay={i * 0.04}>
            <li className="relative flex flex-col lg:items-center lg:text-center">
              {i < howWeWorkProcess.length - 1 ? (
                <span
                  className="absolute left-5 top-10 hidden h-px w-[calc(100%+1rem)] bg-gradient-to-r from-accent-400/80 to-accent-300/30 lg:left-[calc(50%+1.25rem)] lg:top-6 lg:block lg:h-0.5 lg:w-full"
                  aria-hidden
                />
              ) : null}
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white shadow-md ring-4 ring-white">
                {step.step}
              </span>
              <h3 className="font-display mt-4 text-base font-bold text-brand-900 lg:mt-3">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{step.description}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}