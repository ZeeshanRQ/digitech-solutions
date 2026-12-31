/** Owner: replace TODO placeholders with real names, roles, and photos when ready. */

export type TeamMemberPlaceholder = {
  id: string;
  /** TODO: owner to fill */
  name: string;
  /** TODO: owner to fill */
  role: string;
  initials: string;
};

export const teamPlaceholders: TeamMemberPlaceholder[] = [
  // TODO: Replace with founder / lead name and accurate title
  { id: "1", name: "TODO: Founder name", role: "TODO: Founder & lead engineer", initials: "FD" },
  // TODO: Replace with marketing lead
  { id: "2", name: "TODO: Marketing lead", role: "TODO: Digital marketing", initials: "MK" },
  // TODO: Replace with design / delivery role
  { id: "3", name: "TODO: Design lead", role: "TODO: Web & brand design", initials: "DL" },
  // TODO: Optional fourth hire — remove card if not used
  { id: "4", name: "TODO: Engineering", role: "TODO: QA & automation", initials: "QA" },
];