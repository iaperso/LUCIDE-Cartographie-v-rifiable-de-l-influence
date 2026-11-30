# Pilote de cohérence

## Objectif

Vérifier qu'un même moteur peut représenter sans traitement spécial :

1. une personnalité déjà politique ;
2. une personnalité venant d'un autre domaine qui devient candidate ;
3. une campagne électorale comme simple entité relationnelle ;
4. des sources de nature différente ;
5. les limites exactes de ce qu'une preuve permet d'affirmer.

## Cas temporaire

Le corpus contient David Lisnard et Teddy Riner comme données de test de la présidentielle française de 2027.

Le code ne contient :

- aucune question politique pré-écrite ;
- aucun score de candidat ;
- aucune prédiction électorale ;
- aucun jugement idéologique ;
- aucune relation de soutien, financement ou proximité non documentée.

## Critère de réussite

Le pilote est réussi si l'on peut supprimer les fixtures actuelles, importer deux entités totalement différentes et conserver exactement le même code d'affichage, de validation et de navigation.
