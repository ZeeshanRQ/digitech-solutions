import type { SiteImage } from "@/lib/media";

export type PortfolioImageKind = "screenshot" | "preview";

export type PortfolioCoverMeta = SiteImage & {
  kind: PortfolioImageKind;
};

const W = 1280;
const H = 800;

function cover(slug: string, alt: string, creditId: string, kind: PortfolioImageKind): PortfolioCoverMeta {
  return {
    src: `/images/portfolio/${slug}/cover.webp`,
    alt,
    creditId,
    width: W,
    height: H,
    kind,
  };
}

/** Client case studies (slug matches lib/case-studies) */
export const caseStudyPortfolioCovers: Record<string, PortfolioCoverMeta> = {
  "taaq-solutions": cover(
    "taaq-solutions",
    "Homepage screenshot of TAAQ Solutions — exhibition stalls, kiosks and 3D signage in Lahore",
    "portfolio-taaq-solutions-screenshot-v52",
    "screenshot",
  ),
  "retail-brand-paid-social-launch": cover(
    "retail-brand-paid-social-launch",
    "Marketing team reviewing a paid social campaign dashboard on a desktop monitor and laptop in a modern office",
    "portfolio-retail-paid-social-cover-v70",
    "preview",
  ),
  "b2b-saas-platform-build": cover(
    "b2b-saas-platform-build",
    "Two developers at dual monitors showing a SaaS web application dashboard and code editor",
    "portfolio-b2b-saas-cover-v70",
    "preview",
  ),
  "document-qa-api": {
    src: "/images/portfolio/ask-my-documents/cover.webp",
    alt: "Desk photo suggesting a document question-and-answer tool on a desktop computer — illustrative, not a client screenshot",
    creditId: "portfolio-ask-my-documents-photo-v56",
    width: W,
    height: H,
    kind: "preview",
  },
  "clinic-platform-test-automation": {
    src: "/images/portfolio/eyecarex-test-automation/cover.webp",
    alt: "Desk photo suggesting an automated test report on a laptop — illustrative, not a client screenshot",
    creditId: "portfolio-eyecarex-web-qa-photo-v56",
    width: W,
    height: H,
    kind: "preview",
  },
};

/** Engineering portfolio cards (id matches lib/github-portfolio) */
export const engineeringPortfolioCovers: Record<string, PortfolioCoverMeta> = {
  "smart-printers-website": cover(
    "smart-printers-website",
    "Homepage screenshot of the Smart Printers marketing website we delivered",
    "portfolio-smart-printers-screenshot-v52",
    "screenshot",
  ),
  "ask-my-documents": cover(
    "ask-my-documents",
    "Product-style photo of the document Q&A API on an iMac — illustrative UI",
    "portfolio-ask-my-documents-photo-v56",
    "preview",
  ),
  "eyecarex-test-automation": cover(
    "eyecarex-test-automation",
    "Product-style photo of a Cypress test report on a MacBook — illustrative UI",
    "portfolio-eyecarex-web-qa-photo-v56",
    "preview",
  ),
  "eyecare-x-mobile": cover(
    "eyecare-x-mobile",
    "Product-style photo of Appium mobile QA — OTP verification on a smartphone",
    "portfolio-eyecarex-mobile-qa-photo-v56",
    "preview",
  ),
};

export function getEngineeringPortfolioCover(id: string): PortfolioCoverMeta | undefined {
  return engineeringPortfolioCovers[id];
}