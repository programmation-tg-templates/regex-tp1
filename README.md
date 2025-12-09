# TP - Expressions régulières

## Présentation

Ce TP vous permettra de découvrir et de pratiquer les expressions régulières (regex) en TypeScript. Les expressions régulières sont des outils puissants pour valider, rechercher et extraire des motifs dans des chaînes de caractères.

**Compétences visées :**
- Comprendre la syntaxe des expressions régulières
- Valider des formats de données (dates, emails, mots de passe)
- Extraire des informations structurées depuis du texte
- Utiliser les méthodes TypeScript `.test()`, `.match()`, `.exec()`

## Prérequis

- Node.js (version 18 ou supérieure)
- TypeScript
- Jest (pour les tests unitaires)

## Installation

Clonez le dépôt et installez les dépendances :

```bash
npm install
```

## Utilisation

### Lancer les tests

Pour exécuter tous les tests unitaires :

```bash
npm test
```

Pour lancer les tests en mode watch (relance automatique) :

```bash
npm run watch
```

### Implémenter les exercices

Éditez le fichier `src/index.ts` et complétez les fonctions demandées. Les tests vous guideront dans votre progression.

## Exercices

Ce TP comporte 5 exercices de difficulté progressive :

1. **[Exercice 1 : Validation de format de date](exercice1.md)**
   - Objectif : premiers pas avec `.test()` et les quantificateurs
   - Difficulté : ⭐

2. **[Exercice 2 : Validation d'adresse email](exercice2.md)**
   - Objectif : classes de caractères et ancres
   - Difficulté : ⭐⭐

3. **[Exercice 3 : Extraction d'heures](exercice3.md)**
   - Objectif : `.match()` avec le flag global
   - Difficulté : ⭐⭐

4. **[Exercice 4 : Validation de mot de passe avec feedback](exercice4.md)**
   - Objectif : combiner plusieurs regex, retourner un objet structuré
   - Difficulté : ⭐⭐⭐

5. **[Exercice 5 : Parsing de fichier CSV](exercice5.md)**
   - Objectif : traitement ligne par ligne, construction d'objets
   - Difficulté : ⭐⭐⭐⭐

## Ressources

### Documentation officielle

- [MDN - Expressions régulières](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_Expressions)
- [MDN - RegExp](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

### Outils en ligne

- [regex101.com](https://regex101.com/) - Testez vos expressions régulières en temps réel avec explications
- [regexr.com](https://regexr.com/) - Éditeur interactif avec documentation intégrée

### Aide-mémoire

| Motif | Signification |
|-------|---------------|
| `\d` | Un chiffre (0-9) |
| `\w` | Un caractère alphanumérique (a-z, A-Z, 0-9, _) |
| `\s` | Un espace blanc (espace, tabulation, saut de ligne) |
| `.` | N'importe quel caractère (sauf saut de ligne) |
| `^` | Début de chaîne |
| `$` | Fin de chaîne |
| `*` | 0 ou plusieurs occurrences |
| `+` | 1 ou plusieurs occurrences |
| `?` | 0 ou 1 occurrence |
| `{n}` | Exactement n occurrences |
| `{n,m}` | Entre n et m occurrences |
| `[abc]` | Un caractère parmi a, b ou c |
| `[^abc]` | Un caractère qui n'est ni a, ni b, ni c |
| `(...)` | Groupe de capture |

## Structure du projet

```
regex-tp1/
├── README.md              # Ce fichier
├── exercice1.md           # Instructions exercice 1
├── exercice2.md           # Instructions exercice 2
├── exercice3.md           # Instructions exercice 3
├── exercice4.md           # Instructions exercice 4
├── exercice5.md           # Instructions exercice 5
├── src/
│   ├── index.ts          # Votre code (à compléter)
│   └── test/
│       ├── exercice1.test.ts
│       ├── exercice2.test.ts
│       ├── exercice3.test.ts
│       ├── exercice4.test.ts
│       └── exercice5.test.ts
├── package.json
├── jest.config.js
└── tsconfig.json
```

## Conseils

- Commencez par lire attentivement les instructions de chaque exercice
- Utilisez [regex101.com](https://regex101.com/) pour tester vos patterns avant de les intégrer
- Lancez les tests régulièrement pour valider votre progression
- N'hésitez pas à consulter la documentation MDN en cas de doute
- Les expressions régulières sont un outil puissant mais ne remplacent pas toujours la logique métier

Bon travail !
