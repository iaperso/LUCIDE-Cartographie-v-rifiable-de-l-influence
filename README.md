# LUCIDE — Cartographie vérifiable de l’influence

LUCIDE est un prototype de traçabilité des relations d’influence fondé sur un principe simple :

> aucune relation sans preuve visible, aucune causalité implicite.

## Ce que contient ce pilote

- un modèle générique d’entités, relations, sources et preuves ;
- un validateur qui refuse les références cassées et les relations sans preuve ;
- une interface Next.js minimale pour naviguer d’une entité vers ses relations puis vers le dossier de preuve ;
- une méthodologie explicite des niveaux de preuve ;
- un test de cohérence avec deux personnalités réelles utilisées uniquement comme fixtures : David Lisnard et Teddy Riner.

Les personnes du pilote ne déclenchent aucune logique spécifique dans le code. Elles peuvent être remplacées sans modifier le moteur.

## Règles de conception

1. Le code ne contient aucune question politique pré-écrite.
2. Une relation doit utiliser un prédicat explicite : `owns`, `funds`, `candidate_in`, etc.
3. Une relation publique doit pointer vers au moins une preuve.
4. Une preuve doit pointer vers une source identifiable.
5. Une limitation doit dire ce que la relation ne permet pas de conclure.
6. L’IA pourra proposer des relations, jamais les publier seule.

## Démarrer

```bash
npm install
npm run validate:data
npm run dev
```

Puis ouvrir l’application locale indiquée par Next.js.

## Documentation

- [Méthodologie](docs/METHODOLOGY.md)
- [Pilote de cohérence](docs/COHERENCE-PILOT.md)

## État

Ce dépôt est au stade **socle de preuve + pilote de cohérence**. Les prochaines couches prévues sont l’ingestion de sources, la recherche, le graphe interactif, l’historique des assertions, les contre-preuves et la couche IA de proposition/lecture documentaire.
