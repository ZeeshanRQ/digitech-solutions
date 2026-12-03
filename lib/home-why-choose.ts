import type { LucideIcon } from "lucide-react";
import { Code2, Gauge, MapPin, MessageCircle, Receipt, Workflow } from "lucide-react";

export type WhyChooseReason = {
  title: string;
  lines: [string, string];
  icon: LucideIcon;
};

/** Honest, verifiable differentiators — no invented tenure or SLAs */
export const whyChooseReasons: WhyChooseReason[] = [
  {
    icon: Workflow,
    title: "Marketing + engineering, one roof",
    lines: [
      "Campaigns, websites, and integrations planned together.",
      "No hand-offs between a separate “dev shop” and agency.",
    ],
  },
  {
    icon: Code2,
    title: "Built by a software engineer",
    lines: [
      "QA-tested code paths, sensible architecture, security basics.",
      "Not plugin stacks held together with hope.",
    ],
  },
  {
    icon: Gauge,
    title: "Performance-first websites",
    lines: [
      "Static and Next.js builds with a 90+ Lighthouse target.",
      "Speed that helps SEO and conversion, not just a sales slide.",
    ],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp-first capture & automation",
    lines: [
      "Flows that meet customers where they already message.",
      "Bots and handoffs designed with your team in the loop.",
    ],
  },
  {
    icon: Receipt,
    title: "Transparent custom quotes",
    lines: [
      "Written deliverables and starting packages on the site.",
      "Final quotes after discovery — scope you can read.",
    ],
  },
  {
    icon: MapPin,
    title: "A team that works worldwide",
    lines: [
      "Remote discovery and delivery as standard.",
      "Clear communication on WhatsApp, with overlap hours for your timezone.",
    ],
  },
];