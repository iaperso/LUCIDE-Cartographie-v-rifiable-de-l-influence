import Link from "next/link";
import { entities, entityById, relationships } from "@/src/lib/data";

const relationLabels: Record<string, string> = {
  candidate_in: "candidat à",
  owns: "possède",
  funds: "finance",
  supports: "soutient",
  member_of: "membre de",
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">Prototype de cohérence</div>
          <h1>Voir le lien.<br />Voir la preuve.</h1>
          <p className="lead">
            LUCIDE représente des entités et des relations documentées sans transformer proximité,
            chronologie ou ressemblance en causalité.
          </p>
        </div>
        <div className="notice">
          <strong>Données pilote.</strong><br />
          Les personnes affichées ici servent uniquement à tester le moteur générique. Aucun scénario,
          questionnaire politique ou conclusion spécifique n’est codé dans l’application.
        </div>
      </section>

      <section>
        <h2>Entités</h2>
        <div className="grid">
          {entities.filter((e) => e.kind === "person").map((entity) => (
            <Link className="card" href={`/entity/${encodeURIComponent(entity.id)}`} key={entity.id}>
              <small>{entity.kind}</small>
              <h3>{entity.label}</h3>
              <p>{entity.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Relations documentées</h2>
        {relationships.map((relation) => {
          const subject = entityById.get(relation.subjectId);
          const object = entityById.get(relation.objectId);
          return (
            <Link className="relation" href={`/relation/${encodeURIComponent(relation.id)}`} key={relation.id}>
              <strong>{subject?.label ?? relation.subjectId}</strong>
              <span className="arrow">{relationLabels[relation.predicate] ?? relation.predicate}</span>
              <span>{object?.label ?? relation.objectId}</span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
