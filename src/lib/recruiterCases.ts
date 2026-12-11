export const recruiterCaseSlugs = ["weekly-sales-update", "badgeforge", "production-operations"] as const;

export type RecruiterCase = (typeof recruiterCaseSlugs)[number];

export function isRecruiterCase(slug: string): slug is RecruiterCase {
  return recruiterCaseSlugs.some(caseSlug => caseSlug === slug);
}

export function recruiterCaseHref(slug: RecruiterCase) {
  return "/recruiter/case-studies/" + slug;
}

export function recruiterReturnPath(value: string | null | undefined) {
  if (value && recruiterCaseSlugs.some(slug => recruiterCaseHref(slug) === value)) return value;
  return "/recruiter";
}
