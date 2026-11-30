import { buildMetadata } from "@/lib/metadata";
import { PortfolioPageHero } from "@/components/portfolio-page-hero";
import { PortfolioFeaturedCase } from "@/components/portfolio-featured-case";
import { PortfolioGithubGrid } from "@/components/portfolio-github-grid";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Websites, software and QA automation from Digitech Solutions — client case studies and open-source engineering work.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PortfolioPageHero />
      <PortfolioFeaturedCase />
      <PortfolioGithubGrid />
    </>
  );
}