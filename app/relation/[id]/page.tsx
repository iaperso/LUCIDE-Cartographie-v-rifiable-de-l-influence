import Link from "next/link";
import { notFound } from "next/navigation";
import {
  entityById,
  evidenceForRelationship,
  relationshipById,
  relationships,
  sourceById,
} from "@/src/lib/data";

export function generateStaticParams() {
  return relationships.map((relation) => ({ id: relation.id }));
}

export default async function RelationshipPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const relation = relationshipById.get(decodeURIComponent(id));
  if (!relation) notFound();

  const subject = entityById.get(relation.subjectId);
  const object = entityById.get(relation.objectId);
  const proofs = evidenceForRelationship(relation);

  return (
    <>
      <Link className="back" href="/">← Retour</Link>
      <div className="eyebrow">Relation documentée</div>
      <h1>{subject?.label}<br />→ {relation.predicate} →<br />{object?.label}</h1>

      <div className="meta">
        <span className="badge">{relation.level}</span>
        <span className="badge">{relation.status}</span>
        {relation.startDate && <span className="badge">depuis {relation.startDate}</span>}
      </div>

      <section className="section">
        <h2>Preuves</h2>
        {proofs.map((proof) => {
          const source = sourceById.get(proof.sourceId);
          return (
            <article className="proof" key={proof.id}>
              <strong>{proof.statement}</strong>
              {proof.locator && <p><small>{proof.locator}</small></p>}
              {source && (
                <p>
                  Source : <a href={source.url} target="_blank" rel="noreferrer">{source.publisher} — {source.title}</a>
                  <br /><small>Niveau de source : {source.tier} · consultée le {source.accessedAt}</small>
                </p>
              )}
            </article>
          );
        })}
      </section>

      <section className="section">
        <h2>Ce que cette relation ne permet pas d’affirmer</h2>
        {(relation.limitations ?? ["Aucune limitation documentée."]).map((item) => (
          <div className="limit" key={item}>{item}</div>
        ))}
      </section>
    </>
  );
}
