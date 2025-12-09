# Exercice 3 : Extraction d'heures

## Objectif pédagogique

Découvrir l'extraction de données avec `.match()` et le flag global `g`. Passer de la validation à l'extraction d'informations.

## Contexte

Dans les applications web, il est fréquent d'avoir besoin d'extraire des informations structurées depuis du texte. Par exemple, analyser des logs système, extraire des timestamps depuis des messages, ou parser des données depuis un fichier texte.

## Description de la tâche

Écrire une fonction qui extrait toutes les heures au format `hh:mm:ss` présentes dans un texte (potentiellement multiligne).

## Signature de la fonction

```typescript
function extractTimes(text: string): string[]
```

**Paramètres :**
- `text` : chaîne de caractères pouvant contenir plusieurs lignes

**Retour :**
- Tableau contenant toutes les heures trouvées au format `hh:mm:ss`
- Tableau vide si aucune heure n'est trouvée

## Critères

Une heure valide a le format :
- 2 chiffres pour les heures
- `:`
- 2 chiffres pour les minutes
- `:`
- 2 chiffres pour les secondes

**Note :** Pour cet exercice, on ne valide pas si l'heure est correcte (par exemple, `25:99:99` sera extrait même s'il n'est pas valide calendairement).

## Exemples d'utilisation

```typescript
const log1 = "Démarrage du serveur à 14:30:25";
extractTimes(log1);
// ["14:30:25"]

const log2 = `
Connexion utilisateur à 09:15:30
Requête API à 09:15:45
Déconnexion à 09:20:12
`;
extractTimes(log2);
// ["09:15:30", "09:15:45", "09:20:12"]

const log3 = "Aucune heure dans ce texte";
extractTimes(log3);
// []

const log4 = "Rendez-vous à 14:30 demain";  // Format incomplet (pas de secondes)
extractTimes(log4);
// []
```

## Concepts clés

### Méthode match()

Contrairement à `.test()` qui retourne seulement un booléen, `.match()` retourne un tableau contenant les correspondances trouvées.

```typescript
const text = "Il est 10:30:45 et 15:20:10";
const regex = /\d{2}:\d{2}:\d{2}/g;
const result = text.match(regex);
// result = ["10:30:45", "15:20:10"]
```

### Flag global (g)

Le flag `g` (global) permet de trouver **toutes** les occurrences dans la chaîne, pas seulement la première.

```typescript
// Sans le flag g
const regex1 = /\d{2}:\d{2}:\d{2}/;
"10:30:45 et 15:20:10".match(regex1);
// ["10:30:45"]  (seulement la première)

// Avec le flag g
const regex2 = /\d{2}:\d{2}:\d{2}/g;
"10:30:45 et 15:20:10".match(regex2);
// ["10:30:45", "15:20:10"]  (toutes les occurrences)
```

### Gestion du cas "aucune correspondance"

Si `.match()` ne trouve rien, il retourne `null`. Il faut donc gérer ce cas pour retourner un tableau vide.

```typescript
const result = text.match(regex);
return result !== null ? result : [];
// ou plus court :
return text.match(regex) ?? [];
```

## Différence entre test() et match()

| Méthode | Retour | Usage |
|---------|--------|-------|
| `.test()` | `boolean` | Vérifier si un pattern existe |
| `.match()` | `string[] \| null` | Extraire les correspondances |

## Ressources

- [MDN - String.prototype.match()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/match)
- [MDN - Flags des expressions régulières](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions#utiliser_les_drapeaux)
- [MDN - Opérateur de coalescence nulle (??)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

## Conseils

1. Commencez par construire le pattern pour une heure `hh:mm:ss`
2. Testez-le avec `.test()` sur un exemple simple
3. Passez à `.match()` avec le flag `g`
4. N'oubliez pas de gérer le cas où aucune correspondance n'est trouvée
