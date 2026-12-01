import { buildMetadata } from "@/lib/metadata";
import { PortfolioPageHero } from "@/components/portfolio-page-hero";
import { PortfolioFeaturedCase } from "@/components/portfolio-featured-case";
import { PortfolioGithubGrid } from "@/components/portfolio-github-grid";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Portfolio from Digitech Solutions in Lahore — websites, marketing, and software projects with honest case notes. Placeholder studies are labelled clearly.",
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