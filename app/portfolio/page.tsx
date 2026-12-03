import { buildMetadata } from "@/lib/metadata";
import { PortfolioPageHero } from "@/components/portfolio-page-hero";
import { PortfolioFeaturedCase } from "@/components/portfolio-featured-case";
import { PortfolioMoreCases } from "@/components/portfolio-more-cases";
import { PortfolioGithubGrid } from "@/components/portfolio-github-grid";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Portfolio from Digitech Solutions: websites, paid social launches, software builds and engineering projects, with plain-language case notes.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Portfolio", url: absoluteUrl("/portfolio") },
          ])} />
      <PortfolioPageHero />
      <PortfolioFeaturedCase />
      <PortfolioMoreCases />
      <PortfolioGithubGrid />
    </>
  );
}