import Link from "next/link";
import { notFound } from "next/navigation";
import { entities, entityById, relationsForEntity } from "@/src/lib/data";

export function generateStaticParams() {
  return entities.map((entity) => ({ id: entity.id }));
}

export default async function EntityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entity = entityById.get(decodeURIComponent(id));
  if (!entity) notFound();

  const relations = relationsForEntity(entity.id);

  return (
    <>
      <Link className="back" href="/">← Retour</Link>
      <div className="eyebrow">{entity.kind}</div>
      <h1>{entity.label}</h1>
      <p className="lead">{entity.description}</p>

      <section className="section">
        <h2>Relations</h2>
        {relations.length === 0 && <p>Aucune relation documentée dans ce corpus.</p>}
        {relations.map((relation) => {
          const subject = entityById.get(relation.subjectId);
          const object = entityById.get(relation.objectId);
          return (
            <Link className="card" href={`/relation/${encodeURIComponent(relation.id)}`} key={relation.id}>
              <small>{relation.level}</small>
              <h3>{subject?.label} → {relation.predicate} → {object?.label}</h3>
              <p>Ouvrir le dossier de preuve et ses limites.</p>
            </Link>
          );
        })}
      </section>
    </>
  );
}
