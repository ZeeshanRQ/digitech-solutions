import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { bookingCallUrl, siteConfig, whatsappUrl } from "@/lib/site-config";
import { contactFaqs, contactNextSteps } from "@/lib/contact-content";
import { PageHeroLight } from "@/components/page-hero-light";
import { sectionPhotos } from "@/lib/media";
import { ContactForm } from "@/components/contact-form";
import { FaqSection } from "@/components/faq-section";
import { Reveal } from "@/components/motion/reveal";
import { GlassCard } from "@/components/glass-card";
import { isPlaceholderSocialUrl } from "@/lib/social-same-as";

function contactSocialHref(url: string | undefined): string | null {
  const href = url?.trim() ?? "";
  if (!href || isPlaceholderSocialUrl(href)) return null;
  return href;
}

export function ContactPageContent() {
  const facebookHref = contactSocialHref(siteConfig.social.facebook);
  const instagramHref = contactSocialHref(siteConfig.social.instagram);
  const tiktokHref = contactSocialHref(siteConfig.social.tiktok);
  const linkedinHref = contactSocialHref(siteConfig.social.linkedin);
  const xHref = contactSocialHref(siteConfig.social.x);
  const pinterestHref = contactSocialHref(siteConfig.social.pinterest);

  return (
    <>
      <PageHeroLight
        eyebrow="Contact"
        title="Let's talk about your project"
        paragraphs={[
          "Tell us what you are building or fixing — marketing, website, software, CRM, or automation.",
          "We usually reply on WhatsApp the same day during our working hours. Email and the form work too.",
        ]}
        checklist={["Custom quotes after discovery", "Clients around the world", "No fixed price list"]}
        image={sectionPhotos.contactHero}
        primaryCta={{ label: "WhatsApp us", href: whatsappUrl(), variant: "whatsapp" }}
        tertiaryCta={{
          label: "Book a 15-min call",
          href: bookingCallUrl("Hi Digitech Solutions — I'd like to book a 15-min call."),
        }}
        secondaryCta={{ label: "Send a message", href: "#contact-form" }}
      />

      <section id="contact-form" className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <GlassCard className="p-6 sm:p-8 !bg-white/95">
              <h2 className="font-display text-xl font-bold text-brand-900">Send a message</h2>
              <p className="mt-2 text-sm text-brand-600">All fields marked * are required.</p>
              <div className="mt-6">
                <Suspense fallback={<p className="text-sm text-brand-500">Loading form…</p>}>
                  <ContactForm />
                </Suspense>
              </div>
            </GlassCard>
          </Reveal>
          <div className="space-y-4">
            <ContactTile
              icon={MessageCircle}
              title="WhatsApp"
              href={whatsappUrl()}
              detail={siteConfig.contact.whatsapp.display}
              external
            />
            <ContactTile icon={Phone} title="Call" href={siteConfig.contact.phoneHref} detail={siteConfig.contact.phone} />
            <ContactTile icon={Mail} title="Email" href={`mailto:${siteConfig.contact.email}`} detail={siteConfig.contact.email} />
            <ContactTile
              icon={MapPin}
              title="Location"
              detail={siteConfig.contact.address.short}
              detailClassName="hyphens-none break-words text-pretty"
            />
            <ContactTile icon={Clock} title="Working hours" detail="Monday–Saturday, with overlap hours for international calls" />
            <div className="flex flex-wrap gap-3 pt-2">
              {facebookHref ? (
                <a
                  href={facebookHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  Facebook
                </a>
              ) : null}
              {instagramHref ? (
                <a
                  href={instagramHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  Instagram
                </a>
              ) : null}
              {tiktokHref ? (
                <a
                  href={tiktokHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  TikTok
                </a>
              ) : null}
              {linkedinHref ? (
                <a
                  href={linkedinHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  LinkedIn
                </a>
              ) : null}
              {xHref ? (
                <a
                  href={xHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  X
                </a>
              ) : null}
              {pinterestHref ? (
                <a
                  href={pinterestHref}
                  className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  rel="noopener"
                  target="_blank"
                >
                  Pinterest
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <iframe
            title={`Map — ${siteConfig.contact.address.short}`}
            src={siteConfig.contact.mapEmbedUrl}
            className="h-96 w-full rounded-2xl border border-brand-100 shadow-sm"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <p className="mt-3 text-center text-sm text-brand-600">
            Visit us — by appointment.{" "}
            <a
              href={siteConfig.contact.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent-600 hover:underline"
            >
              Open in Maps
            </a>
          </p>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-center text-2xl font-bold text-brand-900">What happens next</h2>
        </Reveal>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {contactNextSteps.map((step, i) => (
            <Reveal as="li" key={step.step} delay={i * 0.05} className="text-center">
              
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="font-display mt-4 font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm text-brand-600">{step.description}</p>
              
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-brand-100 bg-white">
        <FaqSection subject="contacting us" items={contactFaqs} id="contact-faq" />
      </section>
    </>
  );
}

function ContactTile({
  icon: Icon,
  title,
  detail,
  detailClassName,
  href,
  external,
}: {
  icon: typeof Phone;
  title: string;
  detail: string;
  detailClassName?: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <GlassCard className="flex gap-4 p-5 !bg-white/95 transition hover:border-accent-200">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-700">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-500">{title}</p>
        <p
          className={`mt-1 text-sm font-semibold text-brand-900 ${detailClassName ?? "break-all"}`}
        >
          {detail}
        </p>
      </div>
    </GlassCard>
  );
  if (href) {
    return (
      <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="block">
        {inner}
      </Link>
    );
  }
  return inner;
}