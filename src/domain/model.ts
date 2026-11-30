export type EntityKind =
  | "person"
  | "organization"
  | "company"
  | "media"
  | "party"
  | "institution"
  | "campaign"
  | "event"
  | "platform"
  | "other";

export type EvidenceLevel =
  | "established"
  | "corroborated"
  | "indirect"
  | "convergence"
  | "hypothesis"
  | "contested"
  | "refuted";

export type SourceTier = "primary" | "secondary_high" | "secondary" | "lead";

export type RelationType =
  | "owns"
  | "funds"
  | "lends_to"
  | "employs"
  | "directs"
  | "founded"
  | "supports"
  | "participates_in"
  | "organizes_with"
  | "meets"
  | "cites"
  | "publishes"
  | "amplifies"
  | "affiliated_with"
  | "candidate_in"
  | "member_of"
  | "partner_of"
  | "other";

export interface Entity {
  id: string;
  label: string;
  kind: EntityKind;
  description?: string;
  aliases?: string[];
  attributes?: Record<string, string | number | boolean | null>;
}

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt?: string;
  accessedAt: string;
  tier: SourceTier;
  notes?: string;
}

export interface Evidence {
  id: string;
  sourceId: string;
  statement: string;
  quote?: string;
  locator?: string;
}

export interface Relationship {
  id: string;
  subjectId: string;
  predicate: RelationType;
  objectId: string;
  level: EvidenceLevel;
  startDate?: string;
  endDate?: string;
  amount?: {
    value: number;
    currency: string;
  };
  evidenceIds: string[];
  limitations?: string[];
  counterEvidenceIds?: string[];
  status: "active" | "historical" | "retracted";
}

export interface CaseFile {
  id: string;
  title: string;
  purpose: string;
  entityIds: string[];
  relationIds: string[];
  notes?: string[];
}
