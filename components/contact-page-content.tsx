import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { contactFaqs, contactNextSteps, lahoreMapEmbedUrl } from "@/lib/contact-content";
import { PageHeroLight } from "@/components/page-hero-light";
import { sectionPhotos } from "@/lib/media";
import { ContactForm } from "@/components/contact-form";
import { FaqSection } from "@/components/faq-section";
import { Reveal } from "@/components/motion/reveal";
import { GlassCard } from "@/components/glass-card";
import { JsonLd } from "@/components/json-ld";
import { contactPageJsonLd, faqJsonLd, breadcrumbJsonLd, localBusinessJsonLd } from "@/lib/json-ld";

const social = siteConfig.social;

export function ContactPageContent() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          contactPageJsonLd(),
          faqJsonLd(contactFaqs),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
        ]}
      />
      <PageHeroLight
        eyebrow="Contact"
        title="Let's talk about your project"
        paragraphs={[
          "Tell us what you are building or fixing — marketing, website, software, CRM, or automation.",
          "We usually reply on WhatsApp the same day during Pakistan working hours. Email and the form work too.",
        ]}
        checklist={["Custom quotes after discovery", "Lahore · Pakistan · worldwide clients", "No fixed price list"]}
        image={sectionPhotos.contactHero}
        primaryCta={{ label: "WhatsApp us", href: whatsappUrl(), variant: "whatsapp" }}
        secondaryCta={{ label: "Send a message", href: "#contact-form" }}
      />

      <section id="contact-form" className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <GlassCard className="p-6 sm:p-8 !bg-white/95">
              <h2 className="font-display text-xl font-bold text-brand-900">Send a message</h2>
              <p className="mt-2 text-sm text-brand-600">All fields marked * are required.</p>
              <div className="mt-6">
                <ContactForm />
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
            <ContactTile icon={MapPin} title="Location" detail={`${siteConfig.contact.address.full}`} />
            <ContactTile icon={Clock} title="Working hours" detail="Mon–Sat, Pakistan time (flexible for international calls)" />
            <div className="flex flex-wrap gap-3 pt-2">
              {social.facebook ? (
                <a href={social.facebook} className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50" rel="noopener noreferrer" target="_blank">
                  Facebook
                </a>
              ) : null}
              {social.instagram ? (
                <a href={social.instagram} className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50" rel="noopener noreferrer" target="_blank">
                  Instagram
                </a>
              ) : null}
              {social.linkedin ? (
                <a href={social.linkedin} className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50" rel="noopener noreferrer" target="_blank">
                  LinkedIn
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <iframe
            title="Map of Lahore, Pakistan"
            src={lahoreMapEmbedUrl}
            className="h-72 w-full rounded-2xl border border-brand-100 shadow-sm"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p className="mt-2 text-center text-xs text-brand-500">City overview — contact us to arrange a meeting.</p>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-center text-2xl font-bold text-brand-900">What happens next</h2>
        </Reveal>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {contactNextSteps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.05}>
              <li className="text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="font-display mt-4 font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm text-brand-600">{step.description}</p>
              </li>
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
  href,
  external,
}: {
  icon: typeof Phone;
  title: string;
  detail: string;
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
        <p className="mt-1 text-sm font-semibold text-brand-900 break-all">{detail}</p>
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