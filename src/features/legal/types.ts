export type LegalSlug = "privacy" | "terms";

export type LegalBlock =
  | { kind: "text"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "note"; items: string[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export type LegalVersionStatus = "current" | "scheduled" | "past";

export interface LegalVersionSummary {
  version: number;
  title: string;
  summary: string | null;
  status: LegalVersionStatus;
  effectiveAt: string;
  publishedAt: string;
}

export interface LegalDocument extends LegalVersionSummary {
  slug: string;
  sections: LegalSection[];
  upcoming: LegalVersionSummary | null;
}
