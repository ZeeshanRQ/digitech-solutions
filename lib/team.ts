export type TeamMember = {
  id: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  /** TODO: add a photo when a real headshot is available. Initials avatar is used until then. */
  photoSrc?: string;
  /** TODO: add a LinkedIn URL when the profile is ready to publish. */
  linkedinUrl?: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "zeeshan-raza",
    name: "Zeeshan Raza",
    role: "Co-Founder & Technical Lead",
    initials: "ZR",
    bio: "Leads development work across Python, AI agents, LangGraph, Django, and n8n.",
    // TODO: add photoSrc when a headshot is available.
    // TODO: add linkedinUrl when a public LinkedIn profile is available.
  },
  {
    id: "osama-malik",
    name: "Osama Malik",
    role: "Project Manager & QA Lead",
    initials: "OM",
    bio: "Runs project delivery and QA, with a background in trading and financial markets.",
    // TODO: add photoSrc when a headshot is available.
    // TODO: add linkedinUrl when a public LinkedIn profile is available.
  },
  {
    id: "muhammad-affan",
    name: "Muhammad Affan",
    role: "Sales & Client Partner",
    initials: "MA",
    bio: "Works with clients on sales conversations, scoping, and the commercial side of each engagement.",
    // TODO: add photoSrc when a headshot is available.
    // TODO: add linkedinUrl when a public LinkedIn profile is available.
  },
];

/** Kept so older homepage imports keep compiling. Prefer teamMembers. */
export const teamPlaceholders = teamMembers;

export const defaultBlogAuthor = teamMembers[0];
