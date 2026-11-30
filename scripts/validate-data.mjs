import fs from "node:fs";
import path from "node:path";

const read = (name) =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data", name), "utf8"));

const entities = read("entities.json");
const sources = read("sources.json");
const evidence = read("evidence.json");
const relationships = read("relationships.json");
const cases = read("cases.json");

const ids = {
  entity: new Set(entities.map((x) => x.id)),
  source: new Set(sources.map((x) => x.id)),
  evidence: new Set(evidence.map((x) => x.id)),
  relationship: new Set(relationships.map((x) => x.id)),
};

const errors = [];
const unique = (items, label) => {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) errors.push(`${label}: id manquant`);
    if (seen.has(item.id)) errors.push(`${label}: id dupliqué ${item.id}`);
    seen.add(item.id);
  }
};

unique(entities, "entity");
unique(sources, "source");
unique(evidence, "evidence");
unique(relationships, "relationship");
unique(cases, "case");

for (const item of evidence) {
  if (!ids.source.has(item.sourceId)) errors.push(`${item.id}: source inconnue ${item.sourceId}`);
  if (!item.statement?.trim()) errors.push(`${item.id}: statement vide`);
}

for (const relation of relationships) {
  if (!ids.entity.has(relation.subjectId)) errors.push(`${relation.id}: sujet inconnu`);
  if (!ids.entity.has(relation.objectId)) errors.push(`${relation.id}: objet inconnu`);
  if (!Array.isArray(relation.evidenceIds) || relation.evidenceIds.length === 0) {
    errors.push(`${relation.id}: aucune preuve attachée`);
  }
  for (const evidenceId of relation.evidenceIds ?? []) {
    if (!ids.evidence.has(evidenceId)) errors.push(`${relation.id}: preuve inconnue ${evidenceId}`);
  }
}

for (const item of cases) {
  for (const entityId of item.entityIds ?? []) {
    if (!ids.entity.has(entityId)) errors.push(`${item.id}: entité inconnue ${entityId}`);
  }
  for (const relationId of item.relationIds ?? []) {
    if (!ids.relationship.has(relationId)) errors.push(`${item.id}: relation inconnue ${relationId}`);
  }
}

if (errors.length) {
  console.error("Validation LUCIDE échouée:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`LUCIDE data OK — ${entities.length} entités, ${relationships.length} relations, ${evidence.length} preuves.`);
