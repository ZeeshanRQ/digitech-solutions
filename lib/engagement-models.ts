export type EngagementModel = {
  id: string;
  title: string;
  summary: string;
  bestFor: string;
  includes: string[];
};

export const engagementModels: EngagementModel[] = [
  {
    id: "fixed-scope",
    title: "Fixed-scope project",
    summary: "Websites, apps, and campaigns with a clear brief, milestones, and agreed deliverables.",
    bestFor: "Launches, redesigns, and one-off builds with a defined finish line.",
    includes: [
      "Written scope and timeline after discovery",
      "Design, build, or campaign setup to brief",
      "Launch checklist and handover",
      "Post-launch support window (as scoped)",
      "Single point of contact for delivery",
      "You own the code, designs and accounts",
    ],
  },
  {
    id: "retainer",
    title: "Monthly retainer",
    summary: "Ongoing SEO, social, paid ads, and site maintenance with a monthly rhythm.",
    bestFor: "Teams that need steady marketing and upkeep without hiring full-time.",
    includes: [
      "Monthly plan and priority backlog",
      "SEO, content, or ads execution (as scoped)",
      "Site updates and performance checks",
      "Reporting you can read",
      "Fixed monthly hours, unused hours explained",
    ],
  },
  {
    id: "dedicated-team",
    title: "Dedicated team",
    summary: "Developers, QA, or marketers embedded with your workflow, for clients around the world.",
    bestFor: "Product companies and agencies needing extra capacity for quarters or projects.",
    includes: [
      "Named skill mix (dev, QA, marketing)",
      "Sprint or kanban alignment with your tools",
      "Code review and release support",
      "Time zone overlap agreed upfront",
      "Scale up or down with notice",
      "NDA and IP ownership included",
    ],
  },
];