import { Reveal } from "@/components/motion/reveal";
import { teamMembers } from "@/lib/team";

export function HomeMeetTeam() {
  return (
    <section className="border-b border-brand-100 bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Meet the team</p>
          <h2 className="font-display mt-3 text-center text-2xl font-bold text-brand-900 sm:text-3xl">
            People behind Digitech Solutions
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-sm font-medium text-accent-800">
            Working with clients worldwide
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((m, i) => (
            <Reveal as="li" key={m.id} delay={i * 0.05} className="flex h-full flex-col items-center rounded-2xl border border-brand-100 bg-brand-50/80 p-5 text-center shadow-sm">
                {/* TODO: replace initials with m.photoSrc when a real headshot is available. */}
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-lg font-bold text-brand-950 ring-2 ring-white shadow-md">
                  {m.initials}
                </span>
                <p className="font-display mt-4 text-sm font-bold text-brand-900">{m.name}</p>
                <p className="mt-1 text-xs text-brand-600">{m.role}</p>
                {/* TODO: render a LinkedIn link when m.linkedinUrl is set. */}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}