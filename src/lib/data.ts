import entitiesJson from "@/src/data/entities.json";
import sourcesJson from "@/src/data/sources.json";
import evidenceJson from "@/src/data/evidence.json";
import relationshipsJson from "@/src/data/relationships.json";
import casesJson from "@/src/data/cases.json";
import type { CaseFile, Entity, Evidence, Relationship, Source } from "@/src/domain/model";

export const entities = entitiesJson as Entity[];
export const sources = sourcesJson as Source[];
export const evidence = evidenceJson as Evidence[];
export const relationships = relationshipsJson as Relationship[];
export const cases = casesJson as CaseFile[];

export const entityById = new Map(entities.map((item) => [item.id, item]));
export const sourceById = new Map(sources.map((item) => [item.id, item]));
export const evidenceById = new Map(evidence.map((item) => [item.id, item]));
export const relationshipById = new Map(relationships.map((item) => [item.id, item]));

export function relationsForEntity(entityId: string) {
  return relationships.filter(
    (relation) => relation.subjectId === entityId || relation.objectId === entityId,
  );
}

export function evidenceForRelationship(relation: Relationship) {
  return relation.evidenceIds
    .map((id) => evidenceById.get(id))
    .filter((item): item is Evidence => Boolean(item));
}
