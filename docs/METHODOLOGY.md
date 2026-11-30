# Méthodologie LUCIDE

## Principe

LUCIDE sépare systématiquement **fait observé**, **relation**, **preuve**, **limitation** et **interprétation**.

Une relation publique doit avoir au moins une preuve attachée. Une preuve pointe vers une source identifiable. Une relation peut ensuite être qualifiée par un niveau de preuve sans que ce niveau remplace les documents eux-mêmes.

## Niveaux

- **established** : preuve directe ou document primaire suffisamment explicite ;
- **corroborated** : plusieurs éléments fiables convergent ;
- **indirect** : les faits intermédiaires sont établis mais la causalité finale ne l'est pas ;
- **convergence** : proximité de thèmes ou d'intérêts, sans coordination démontrée ;
- **hypothesis** : piste à vérifier ;
- **contested** : éléments substantiels contradictoires ;
- **refuted** : preuve ultérieure incompatible avec l'affirmation.

## Ce que le moteur ne doit jamais faire

- créer une relation parce que deux acteurs apparaissent dans la même source ;
- transformer une proximité en coordination ;
- transformer une amplification en commande ;
- inférer une intention politique à partir d'une propriété capitalistique ;
- publier une relation sensible générée uniquement par un modèle d'IA ;
- masquer l'absence de données.

## Données de test

Les fixtures de personnes réelles existent uniquement pour tester la cohérence du modèle. Elles ne doivent entraîner aucune logique spéciale dans le code. Les supprimer ou les remplacer ne doit pas modifier le fonctionnement du moteur.
