# Exercice 4 : Validation de mot de passe avec feedback détaillé

## Objectif pédagogique

Combiner plusieurs expressions régulières et construire un objet de retour structuré. Fournir un feedback précis à l'utilisateur.

## Contexte

Dans les formulaires d'inscription, il est important de guider l'utilisateur avec des messages clairs sur les critères de sécurité du mot de passe. Plutôt que de simplement dire "mot de passe invalide", on peut indiquer précisément quels critères ne sont pas respectés.

## Description de la tâche

Écrire une fonction qui valide un mot de passe selon plusieurs critères et retourne un objet détaillé indiquant quels critères sont respectés et un message d'erreur global.

## Signature de la fonction

```typescript
interface PasswordValidation {
  isValid: boolean;
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasDigit: boolean;
  hasSpecialChar: boolean;
  errors: string;
}

function validatePassword(password: string): PasswordValidation
```

**Paramètres :**
- `password` : chaîne de caractères à valider

**Retour :**
- Objet `PasswordValidation` avec le détail de chaque critère

## Critères de validation

Un mot de passe est valide s'il respecte **tous** les critères suivants :

1. **Au moins 8 caractères** (`hasMinLength`)
2. **Au moins une majuscule** (A-Z) (`hasUppercase`)
3. **Au moins une minuscule** (a-z) (`hasLowercase`)
4. **Au moins un chiffre** (0-9) (`hasDigit`)
5. **Au moins un caractère spécial** parmi `!@#$%^&*()_+-=[]{}|;:,.<>?` (`hasSpecialChar`)

Le champ `errors` doit contenir un message listant tous les critères non respectés, séparés par des virgules. Si le mot de passe est valide, `errors` est une chaîne vide.

## Exemples d'utilisation

```typescript
validatePassword("Ab3!xyz");
// {
//   isValid: false,
//   hasMinLength: false,
//   hasUppercase: true,
//   hasLowercase: true,
//   hasDigit: true,
//   hasSpecialChar: true,
//   errors: "Le mot de passe doit contenir au moins 8 caractères"
// }

validatePassword("Abcdefgh");
// {
//   isValid: false,
//   hasMinLength: true,
//   hasUppercase: true,
//   hasLowercase: true,
//   hasDigit: false,
//   hasSpecialChar: false,
//   errors: "Le mot de passe doit contenir au moins un chiffre, Le mot de passe doit contenir au moins un caractère spécial"
// }

validatePassword("Secure123!");
// {
//   isValid: true,
//   hasMinLength: true,
//   hasUppercase: true,
//   hasLowercase: true,
//   hasDigit: true,
//   hasSpecialChar: true,
//   errors: ""
// }
```

## Concepts clés

### Tester plusieurs critères

Contrairement aux exercices précédents, vous allez utiliser **plusieurs expressions régulières** indépendantes, une pour chaque critère.

```typescript
const hasUppercase = /[A-Z]/.test(password);
const hasLowercase = /[a-z]/.test(password);
// etc.
```

### Classes de caractères

- `[A-Z]` : une majuscule
- `[a-z]` : une minuscule
- `\d` ou `[0-9]` : un chiffre
- `[!@#$%^&*()_+-=[\]{}|;:,.<>?]` : caractères spéciaux

**Attention :** Certains caractères spéciaux doivent être échappés dans les classes : `[`, `]`, `\`, etc.

### Construire le message d'erreur

Créez un tableau vide et ajoutez les messages d'erreur pour chaque critère non respecté :

```typescript
const errorMessages: string[] = [];
if (!hasMinLength) {
  errorMessages.push("Le mot de passe doit contenir au moins 8 caractères");
}
// ... autres critères
const errors = errorMessages.join(", ");
```

### Calculer isValid

Le mot de passe est valide si **tous** les critères sont respectés :

```typescript
const isValid = hasMinLength && hasUppercase && hasLowercase && hasDigit && hasSpecialChar;
```

## Approche suggérée

1. Testez chaque critère séparément avec une expression régulière
2. Stockez le résultat de chaque test dans une variable booléenne
3. Construisez le tableau de messages d'erreur
4. Assemblez l'objet de retour

## Ressources

- [MDN - RegExp.prototype.test()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)
- [MDN - Array.prototype.join()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/join)
- [MDN - Classes de caractères](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions/Character_Classes)

## Conseils

- N'utilisez **pas** de lookaheads (`(?=...)`) - une approche simple avec `.test()` est suffisante
- Testez chaque regex individuellement avant de tout assembler
- Pensez à échapper les caractères spéciaux dans les classes de caractères
