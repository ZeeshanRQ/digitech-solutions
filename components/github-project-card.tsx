import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { GithubPortfolioProject } from "@/lib/github-portfolio";
import { GithubProjectCover } from "@/components/github-project-cover";

export function GithubProjectCard({ project }: { project: GithubPortfolioProject }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-200/60 hover:shadow-lg hover:shadow-accent-500/10">
      <GithubProjectCover category={project.category} title={project.title} />
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-600">{project.category}</span>
        <h3 className="font-display mt-2 text-lg font-bold text-brand-900">{project.title}</h3>
        <p className="mt-2 text-sm font-medium leading-relaxed text-brand-800">{project.valueProposition}</p>

        <dl className="mt-4 space-y-3 text-sm text-brand-600">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-brand-500">Challenge</dt>
            <dd className="mt-1 leading-relaxed">{project.challenge}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-brand-500">What we built</dt>
            <dd className="mt-1 leading-relaxed">{project.built}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-brand-500">Impact</dt>
            <dd className="mt-1 leading-relaxed">{project.impact}</dd>
          </div>
        </dl>

        <ul className="mt-4 flex-1 space-y-1.5 text-sm text-brand-700">
          {project.capabilities.map((c) => (
            <li key={c} className="flex gap-2 leading-snug">
              <span className="text-accent-600" aria-hidden>
                ·
              </span>
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-brand-100 pt-4">
          {project.stack.map((t) => (
            <span key={t} className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-medium text-brand-700">
              {t}
            </span>
          ))}
          <div className="mt-3 flex w-full flex-wrap gap-3">
            <Link
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline"
            >
              View on GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </Link>
            {project.demoUrl ? (
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                Live demo →
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}