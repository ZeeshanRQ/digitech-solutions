import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { isPlaceholderSocialUrl } from "@/lib/social-same-as";

export type UtilitySocialId =
  | "whatsapp"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "x"
  | "youtube"
  | "tiktok"
  | "pinterest";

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
  pinterest: "Pinterest",
};

/** WhatsApp always uses `whatsappUrl()`; other entries are omitted when empty. */
export function utilitySocialLinks(): UtilitySocialLink[] {
  const out: UtilitySocialLink[] = [
    { id: "whatsapp", href: whatsappUrl(), label: "WhatsApp", priority: 0 },
  ];

  const order: { id: Exclude<UtilitySocialId, "whatsapp">; priority: number }[] = [
    { id: "facebook", priority: 1 },
    { id: "instagram", priority: 2 },
    { id: "tiktok", priority: 3 },
    { id: "linkedin", priority: 4 },
    { id: "x", priority: 5 },
    { id: "pinterest", priority: 6 },
    { id: "youtube", priority: 7 },
  ];

  for (const { id, priority } of order) {
    const href = siteConfig.social[id]?.trim() ?? "";
    if (!href || isPlaceholderSocialUrl(href)) continue;
    out.push({ id, href, label: labels[id], priority });
  }

  return out;
}