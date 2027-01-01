import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-url";
import { whatsappUrl } from "@/lib/site-config";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/json-ld";
import { JsonLd } from "@/components/json-ld";
import { PageHeroLight } from "@/components/page-hero-light";
import { BreadcrumbsNav } from "@/components/breadcrumbs-nav";
import { FaqSection } from "@/components/faq-section";
import { CtaButton } from "@/components/cta-button";
import { sectionPhotos } from "@/lib/media";
import { ukBuildAreas, ukFaqs, ukRelevantWork } from "@/lib/uk-page";

const gbpWhatsapp = whatsappUrl(
  "Hi Digitech Solutions — I would like a quote in GBP for work with a UK business.",
);

export const metadata = buildMetadata({
  title: "Web & AI Agency for UK Businesses",
  description:
    "Websites, web apps, AI automation and marketing for UK businesses. Overlap with UK working hours, quotes in GBP and clear written scope.",
  path: "/uk",
});

export default function UkPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(ukFaqs),
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "UK businesses", url: absoluteUrl("/uk") },
          ]),
        ]}
      />
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <BreadcrumbsNav
            items={[
              { label: "Home", href: "/" },
              { label: "UK businesses" },
            ]}
          />
        </div>
      </div>
      <PageHeroLight
        eyebrow="United Kingdom"
        title="Web & AI Agency for UK Businesses"
        paragraphs={[
          "Digitech Solutions builds websites, custom web apps, AI automation and marketing for UK startups, smaller companies, and agencies that need extra capacity, including buyers in London. We are based in Lahore. The work is delivered remotely.",
          "This page answers the questions we hear from the UK: morning overlap, a quote in pounds, how a project runs, and what a contract on this site does and does not promise.",
        ]}
        checklist={["Quotes in GBP on request", "About 3–4 hours on UK mornings", "You own the code"]}
        image={sectionPhotos.howWeWorkHero}
        primaryCta={{ label: "Get a quote in GBP", href: gbpWhatsapp, variant: "whatsapp" }}
        secondaryCta={{ label: "Contact form", href: "/contact/" }}
      />

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          What UK clients usually ask us to build
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-700">
          The same services as the rest of our site, described here for a UK buyer. Each link goes to the full
          service page. Nothing below is a price.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {ukBuildAreas.map((area) => (
            <li key={area.title} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-brand-900">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-700">{area.text}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {area.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-semibold text-accent-700 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="section-pad mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
            Working hours and overlap with the UK
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700">
            <p>
              Pakistan is 5 hours ahead of the UK in winter, when the UK is on GMT, and 4 hours ahead in summer, when
              the UK is on British Summer Time. Pakistan does not change its clocks. In 2026 the UK moves onto summer
              time on 29 March and back to GMT on 25 October. The gap changes on those mornings, and it stays at the
              new gap until the next change.
            </p>
            <p>
              We overlap UK mornings by about 3 to 4 hours. That block is for calls and for replies the same morning.
              A winter example is 9:00 to 13:00 UK time, which is 14:00 to 18:00 in Pakistan. In summer the same UK
              morning is an hour earlier in Lahore. We agree the exact hours in the proposal. We do not promise to
              staff a full UK afternoon.
            </p>
            <p>
              Outside that window the work continues, and you see it in a written update. A note sent on WhatsApp or
              email after we log off is there the next morning. It is not a missed call.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <HoursTable
              caption="UK winter (GMT). Pakistan is 5 hours ahead."
              rows={[
                ["09:00", "14:00"],
                ["10:00", "15:00"],
                ["12:00", "17:00"],
                ["13:00", "18:00"],
              ]}
            />
            <HoursTable
              caption="UK summer (BST). Pakistan is 4 hours ahead."
              rows={[
                ["09:00", "13:00"],
                ["10:00", "14:00"],
                ["12:00", "16:00"],
                ["13:00", "17:00"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          Pricing in pounds
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700">
          <p>
            Hourly work starts from $25/hr and projects start from $1,000. After a discovery call you receive a
            written quote. If you want that quote in GBP, say so and we will price it in pounds. The quote names what
            is included, what is out of scope, and how the work is phased.
          </p>
          <p>
            Three ways of working sit behind the number. A fixed-scope project has a finish line: a site, an app, or
            the setup of a campaign. A monthly retainer is ongoing SEO, social, ads or care of a site, with a set
            amount of time each month. A dedicated team is extra developers, QA or marketers in your tools for a
            longer stretch, with overlap hours agreed first.{" "}
            <Link href="/how-we-work/" className="font-semibold text-accent-700 hover:underline">
              How we work
            </Link>{" "}
            sets those models out in full.
          </p>
          <p>
            What moves the price is the work: how many screens or journeys, which integrations, who writes the
            content, how finished the design must be, and whether you want support after launch. We will not put
            sample figures on this page. If the brief grows, we say so and agree the change before the extra work
            starts.
          </p>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-white">
        <div className="section-pad mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
            How a UK project runs
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-700">
            One named contact for the whole job. Day-to-day messages on WhatsApp or email. A written update you can
            forward to a colleague who was not on the call.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ukSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <span className="text-xs font-bold uppercase tracking-widest text-accent-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-700">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          Contracts, ownership and data
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700">
          <p>
            The agreement is the written scope, plus the terms both sides accept. We are not a law firm. This page is
            not a contract, and it does not create one.
          </p>
          <p>
            You own the code, the designs and the accounts. We build in repositories and ad accounts you control
            where that is possible, and we hand over what we still hold, with notes your next developer can follow.
            We do not keep the work as leverage when the project ends.
          </p>
          <p>
            We will sign a non-disclosure agreement when you need one. Tell us before you send anything sensitive. On
            a dedicated team, an NDA and a written statement that you own the intellectual property are part of the
            model.
          </p>
          <p>
            If your company has data terms a supplier must sign, send them. We will read them and sign what we can
            actually keep. We do not claim a UK GDPR certification, an ICO registration, or any legal status that is
            not in a document we have signed with you. Duties about personal data belong in that document.
          </p>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="section-pad mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
            Paying us from the UK
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700">
            <p>
              When you accept a quote, we invoice the amount and the currency we agreed. GBP is available on request.
              A fixed project is split into payments tied to the milestones in that quote, for example a start
              payment and a payment when the work is handed over. A retainer is invoiced on the monthly rhythm in the
              agreement. The split you are asked to follow is the one in your quote.
            </p>
            <p>
              The invoice also names how to pay. We agree that route with you before the first invoice, so you are
              not guessing where the money goes. We have not listed card processors or transfer services here. The
              route that applies to you is the one written on the invoice.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">Relevant work</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-700">
          We do not have a UK client we are willing to name on this page, and we will not invent one. These notes
          show the kind of work. Read them for the approach, not for a logo from your city.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {ukRelevantWork.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block h-full rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition hover:border-accent-300"
              >
                <span className="font-display text-base font-bold text-brand-900">{item.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-brand-600">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-brand-600">
          The full set is on the{" "}
          <Link href="/portfolio/" className="font-semibold text-accent-700 hover:underline">
            portfolio
          </Link>
          .
        </p>
      </section>

      <section className="border-t border-brand-100 bg-white">
        <FaqSection
          subject="working with a UK business"
          title="UK client questions"
          intro="Hours, pounds, ownership and timing. If your question is not here, ask it on the discovery call."
          items={ukFaqs}
          id="uk-faq"
        />
      </section>

      <section className="border-t border-brand-100 bg-brand-50 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-brand-900">Get a quote in GBP</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-700 sm:text-base">
            Send the goal, any deadline, and whether you want the quote in pounds. We reply with the next step, then
            a written scope. Nothing starts until you approve it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CtaButton variant="whatsapp" href={gbpWhatsapp}>
              WhatsApp a GBP quote
            </CtaButton>
            <CtaButton href="/contact/">Contact form</CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}

const ukSteps: { title: string; text: string }[] = [
  {
    title: "Discovery call",
    text: "A video call. We ask what you are trying to ship, who it is for, what you already have, and which hours you need us online.",
  },
  {
    title: "Written scope and quote",
    text: "Deliverables, assumptions, what is out of scope, a timeline and a price. In GBP if you asked for pounds. You can change it before anything is built.",
  },
  {
    title: "Build in milestones",
    text: "Design and build in pieces you can click. Each milestone has a demo. Blockers are raised when they appear, not saved for the last week.",
  },
  {
    title: "QA and launch",
    text: "The paths we agreed are checked before the thing is public. Tracking, accounts and the handover list are part of launch, not a favour afterwards.",
  },
  {
    title: "Handover",
    text: "You leave with the code, the designs, the accounts and short documentation. Ownership is yours whether or not you keep us on.",
  },
  {
    title: "Support, if you want it",
    text: "A retainer, a short support window, or a clean stop. Ongoing help is optional and written down. It is not assumed.",
  },
];

function HoursTable({ caption, rows }: { caption: string; rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-brand-100 bg-white">
      <table className="w-full min-w-[18rem] border-collapse text-sm">
        <caption className="px-4 py-3 text-left text-sm font-semibold text-brand-800">{caption}</caption>
        <thead>
          <tr className="border-t border-brand-100 bg-brand-50 text-left text-xs font-bold uppercase tracking-wider text-brand-600">
            <th scope="col" className="px-4 py-2">
              UK
            </th>
            <th scope="col" className="px-4 py-2">
              Pakistan (PKT)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([uk, pk]) => (
            <tr key={uk} className="border-t border-brand-100">
              <td className="px-4 py-2 text-brand-800">{uk}</td>
              <td className="px-4 py-2 text-brand-800">{pk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
