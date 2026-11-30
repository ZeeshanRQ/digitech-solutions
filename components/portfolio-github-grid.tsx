"use client";

import { useMemo, useState } from "react";
import {
  githubPortfolioProjects,
  portfolioCategories,
  type PortfolioCategory,
} from "@/lib/github-portfolio";
import { GithubProjectCard } from "@/components/github-project-card";
import { Reveal } from "@/components/motion/reveal";

export function PortfolioGithubGrid() {
  const [active, setActive] = useState<PortfolioCategory | "All">("All");

  const filtered = useMemo(
    () =>
      active === "All" ? githubPortfolioProjects : githubPortfolioProjects.filter((p) => p.category === active),
    [active],
  );

  const tabs = portfolioCategories.filter(
    (c) => c === "All" || githubPortfolioProjects.some((p) => p.category === c),
  );

  return (
    <section className="section-pad mx-auto max-w-6xl">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter portfolio by category"
      >
        {tabs.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === cat
                ? "bg-brand-900 text-white shadow-md"
                : "border border-brand-200 bg-white text-brand-700 hover:border-accent-300 hover:text-brand-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.05}>
            <li className="h-full">
              <GithubProjectCard project={project} />
            </li>
          </Reveal>
        ))}
      </ul>

      <p className="mt-8 text-center text-xs text-brand-500">
        Open-source samples from our engineering team — descriptions match each repository README.
      </p>
    </section>
  );
}