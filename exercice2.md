# Exercice 2 : Validation d'adresse email

## Objectif pédagogique

Approfondir les expressions régulières avec les classes de caractères et les ancres. Construire un validateur d'email simplifié.

## Contexte

La validation d'adresses email est une tâche courante dans les formulaires web (inscription, connexion, newsletter, etc.). Bien que la spécification RFC 5322 définissant le format email soit très complexe, une validation simplifiée est souvent suffisante pour la plupart des cas d'usage.

## Description de la tâche

Écrire une fonction qui valide qu'une chaîne de caractères correspond à un format d'adresse email valide selon des critères simplifiés.

## Signature de la fonction

```typescript
function isValidEmail(email: string): boolean
```

**Paramètres :**
- `email` : chaîne de caractères à valider

**Retour :**
- `true` si l'email est valide selon les critères ci-dessous
- `false` sinon

## Critères de validation

L'email est valide si :
- Il contient **un seul** `@`
- La partie locale (avant le `@`) :
  - Contient au moins 1 caractère
  - Peut contenir des lettres, chiffres, points (`.`), tirets (`-`), underscores (`_`)
- Le domaine (après le `@`) :
  - Contient au moins un point (`.`)
  - Peut contenir des lettres, chiffres, points, tirets
  - L'extension (après le dernier `.`) contient au moins 2 caractères
- Pas d'espaces dans l'email

## Exemples d'utilisation

```typescript
isValidEmail("user@example.com")           // true
isValidEmail("jean.dupont@example.fr")     // true
isValidEmail("contact@sub.example.org")    // true
isValidEmail("user_123@test-domain.co.uk") // true

isValidEmail("user@example")               // false (pas de point dans le domaine)
isValidEmail("@example.com")               // false (partie locale vide)
isValidEmail("user@@example.com")          // false (deux @)
isValidEmail("user @example.com")          // false (espace)
isValidEmail("user@example.c")             // false (extension trop courte)
isValidEmail("userexample.com")            // false (pas de @)
```

## Concepts clés

### Classes de caractères

- `[a-z]` : une lettre minuscule
- `[A-Z]` : une lettre majuscule
- `[0-9]` : un chiffre (équivalent à `\d`)
- `[a-zA-Z0-9]` : une lettre ou un chiffre
- `[a-zA-Z0-9._-]` : une lettre, un chiffre, un point, un underscore ou un tiret

### Raccourcis utiles

- `\w` : équivalent à `[a-zA-Z0-9_]` (lettre, chiffre ou underscore)

### Quantificateurs

- `+` : 1 ou plusieurs occurrences
- `*` : 0 ou plusieurs occurrences
- `{2,}` : au moins 2 occurrences

### Ancres

- `^` : début de chaîne
- `$` : fin de chaîne

## Approche suggérée

Décomposez le problème en parties :

1. **Partie locale** : `[...]+ ` (au moins 1 caractère parmi ceux autorisés)
2. **Arobase** : `@`
3. **Domaine** : `[...]+` (lettres, chiffres, points, tirets)
4. **Extension** : vérifier qu'il y a bien un point suivi d'au moins 2 caractères

Combinez ensuite ces parties dans une seule expression régulière avec ancres `^...$`.

## Ressources

- [MDN - Classes de caractères](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions/Character_Classes)
- [MDN - Quantificateurs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions/Quantifiers)
- [RFC 5322 (pour information)](https://datatracker.ietf.org/doc/html/rfc5322) - Format email complet (très complexe)

## Note importante

Cette validation est **simplifiée** et ne couvre pas tous les cas autorisés par la RFC 5322. Pour une validation production robuste, il est recommandé d'utiliser des bibliothèques spécialisées ou de vérifier l'email par envoi d'un code de confirmation.
