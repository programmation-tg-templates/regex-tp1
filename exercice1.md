# Exercice 1 : Validation de format de date

## Objectif pédagogique

Découvrir les bases des expressions régulières en validant un format de date simple. Vous allez apprendre à utiliser la méthode `.test()` et les quantificateurs.

## Contexte

Dans les applications web, il est fréquent de devoir valider des formats de dates avant de les traiter. Par exemple, lorsqu'un utilisateur remplit un formulaire, vous voulez vous assurer que la date est bien au format attendu avant de l'enregistrer en base de données.

## Description de la tâche

Écrire une fonction qui valide qu'une chaîne de caractères correspond au format de date `dd/mm/yyyy` ou `dd-mm-yyyy`.

**Important :** Il s'agit uniquement d'une validation de **format**, pas d'une validation calendaire. Vous ne devez pas vérifier si la date existe réellement (par exemple, 31/02/2025 sera considéré comme valide pour cet exercice).

## Signature de la fonction

```typescript
function isValidDate(dateStr: string): boolean
```

**Paramètres :**
- `dateStr` : chaîne de caractères à valider

**Retour :**
- `true` si la chaîne correspond au format attendu
- `false` sinon

## Critères de validation

La date est valide si :
- Elle contient exactement 2 chiffres pour le jour
- Suivis d'un séparateur (`/` ou `-`)
- Suivis de 2 chiffres pour le mois
- Suivis du même séparateur
- Suivis de 4 chiffres pour l'année
- Rien avant ou après (pas d'espaces, pas de texte supplémentaire)

## Exemples d'utilisation

```typescript
isValidDate("01/12/2025")   // true
isValidDate("31-12-2025")   // true
isValidDate("1/12/2025")    // false (jour à 1 chiffre)
isValidDate("01/1/2025")    // false (mois à 1 chiffre)
isValidDate("01/12/25")     // false (année à 2 chiffres)
isValidDate("01-12/2025")   // false (séparateurs mixtes)
isValidDate("01/12/2025 ")  // false (espace à la fin)
isValidDate("abc01/12/2025")// false (texte avant)
```

## Concepts clés

### Quantificateurs

- `\d` : représente un chiffre (0-9)
- `\d{2}` : représente exactement 2 chiffres
- `\d{4}` : représente exactement 4 chiffres

### Ancres

- `^` : début de la chaîne
- `$` : fin de la chaîne

L'utilisation de `^` et `$` garantit que rien n'est présent avant ou après le pattern.

### Classes de caractères

- `[/-]` : représente soit `/` soit `-`

### Méthode test()

La méthode `.test()` d'un objet `RegExp` retourne `true` si le pattern correspond à la chaîne, `false` sinon.

```typescript
const regex = /\d{2}/;  // Exactement 2 chiffres
regex.test("42");       // true
regex.test("abc");      // false
```

## Ressources

- [MDN - RegExp.prototype.test()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)
- [MDN - Quantificateurs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions/Quantifiers)
- [MDN - Assertions](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions/Assertions)

## Conseils

1. Commencez par écrire le pattern pour une date avec `/` comme séparateur
2. Testez votre pattern sur [regex101.com](https://regex101.com/)
3. Modifiez ensuite pour accepter aussi `-`
4. N'oubliez pas les ancres `^` et `$` pour valider toute la chaîne
