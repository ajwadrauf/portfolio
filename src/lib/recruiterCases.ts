export const recruiterCaseSlugs = ["weekly-sales-update", "badgeforge", "production-operations"] as const;

export type RecruiterCase = (typeof recruiterCaseSlugs)[number];

export function isRecruiterCase(slug: string): slug is RecruiterCase {
  return recruiterCaseSlugs.some(caseSlug => caseSlug === slug);
}

export function recruiterCaseHref(slug: RecruiterCase) {
  return "/recruiter/case-studies/" + slug;
}

export function isInterviewItem(item: unknown): item is "slides" | "artifact" {
  return item === "slides" || item === "artifact";
}

export function interviewHref(item: "slides" | "artifact") {
  return "/recruiter/interview/" + item;
}

export function recruiterReturnPath(value: string | null | undefined) {
  if (value === interviewHref("slides") || value === interviewHref("artifact")) return value;
  if (value && recruiterCaseSlugs.some(slug => recruiterCaseHref(slug) === value)) return value;
  return "/recruiter";
}
