import { siteConfig, whatsappUrl } from "@/lib/site-config";

export type UtilitySocialId =
  | "whatsapp"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "x"
  | "youtube"
  | "tiktok";

export type UtilitySocialLink = {
  id: UtilitySocialId;
  href: string;
  label: string;
  /** Shown in the compact mobile strip (first row). */
  priority: number;
};

const labels: Record<Exclude<UtilitySocialId, "whatsapp">, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  x: "X (Twitter)",
  youtube: "YouTube",
  tiktok: "TikTok",
};

/** WhatsApp always uses `whatsappUrl()`; other entries are omitted when empty. */
export function utilitySocialLinks(): UtilitySocialLink[] {
  const out: UtilitySocialLink[] = [
    { id: "whatsapp", href: whatsappUrl(), label: "WhatsApp", priority: 0 },
  ];

  const order: { id: Exclude<UtilitySocialId, "whatsapp">; priority: number }[] = [
    { id: "facebook", priority: 1 },
    { id: "instagram", priority: 2 },
    { id: "linkedin", priority: 3 },
    { id: "x", priority: 4 },
    { id: "youtube", priority: 5 },
    { id: "tiktok", priority: 6 },
  ];

  for (const { id, priority } of order) {
    const href = siteConfig.social[id]?.trim();
    if (!href) continue;
    out.push({ id, href, label: labels[id], priority });
  }

  return out;
}