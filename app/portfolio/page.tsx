import { buildMetadata } from "@/lib/metadata";
import { PortfolioPageHero } from "@/components/portfolio-page-hero";
import { PortfolioFeaturedCase } from "@/components/portfolio-featured-case";
import { PortfolioMoreCases } from "@/components/portfolio-more-cases";
import { JsonLd } from "@/components/json-ld";
import { caseStudies } from "@/lib/case-studies";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Web and AI Project Case Studies",
  description:
    "Case studies from Digitech Solutions: websites, paid social launches, SaaS builds and test automation, each written in plain language for buyers.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Portfolio", url: absoluteUrl("/portfolio") },
          ]),
          itemListJsonLd(
            "Digitech Solutions case studies",
            caseStudies.map((study) => ({
              name: study.title,
              url: absoluteUrl(`/portfolio/${study.slug}`),
            })),
          ),
        ]}
      />
      <PortfolioPageHero />
      <PortfolioFeaturedCase />
      <PortfolioMoreCases />
    </>
  );
}