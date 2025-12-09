# Exercice 5 : Parsing de fichier CSV simplifié

## Objectif pédagogique

Combiner expressions régulières et traitement de données pour parser un format structuré. Construire des objets depuis du texte brut.

## Contexte

Le format CSV (Comma-Separated Values) est très utilisé pour échanger des données entre applications. Bien que des bibliothèques robustes existent pour parser du CSV, comprendre le principe de base vous permettra de traiter des formats de données simples dans vos applications web.

## Description de la tâche

Écrire une fonction qui parse un fichier CSV simple et retourne un tableau d'objets. Chaque objet représente une ligne de données avec les noms de colonnes comme clés.

**Note :** Cette version est **simplifiée** - les champs ne contiennent pas de virgules (pas de guillemets à gérer).

## Signature de la fonction

```typescript
interface CsvRow {
  [key: string]: string;
}

function parseSimpleCsv(csvText: string): CsvRow[]
```

**Paramètres :**
- `csvText` : contenu du fichier CSV sous forme de chaîne

**Retour :**
- Tableau d'objets où chaque objet représente une ligne de données

## Format CSV attendu

```csv
nom,age,ville
Alice,25,Paris
Bob,30,Lyon
Charlie,22,Marseille
```

La **première ligne** contient les noms des colonnes.
Les **lignes suivantes** contiennent les données.

## Exemples d'utilisation

```typescript
const csv1 = `name,age,city
Alice,25,Paris
John,30,Londres
Bob,22,Berlin`;

parseSimpleCsv(csv1);
// [
//   { name: "Alice", age: "25", city: "Paris" },
//   { name: "John", age: "30", city: "Londres" },
//   { name: "Bob", age: "22", city: "Berlin" }
// ]

const csv2 = `product,price
Laptop,999
Mouse,25`;

parseSimpleCsv(csv2);
// [
//   { product: "Laptop", price: "999" },
//   { product: "Mouse", price: "25" }
// ]

const csv3 = "";
parseSimpleCsv(csv3);
// []
```

## Approche progressive

### Étape 1 : Séparer les lignes

Utilisez `.split()` pour séparer le texte en lignes :

```typescript
const lines = csvText.split('\n');
```

**Attention :** Certaines lignes peuvent être vides (fin de fichier, lignes vides) - il faudra les filtrer.

### Étape 2 : Extraire le header

La première ligne contient les noms de colonnes :

```typescript
const headerLine = lines[0];
const headers = headerLine.split(',');
// headers = ["name", "age", "city"]
```

### Étape 3 : Parser chaque ligne de données

Pour chaque ligne après la première :
1. Séparez les valeurs avec `.split(',')`
2. Créez un objet en associant chaque valeur au header correspondant

```typescript
const dataLine = "Alice,25,Paris";
const values = dataLine.split(',');  // ["Alice", "25", "Paris"]

// Construire l'objet
const row: CsvRow = {};
for (let i = 0; i < headers.length; i++) {
  row[headers[i]] = values[i];
}
// row = { name: "Alice", age: "25", city: "Paris" }
```

### Étape 4 : Gérer les cas limites

- Texte vide → retourner `[]`
- Lignes vides → les ignorer avec `.filter()`
- Ligne sans header → retourner `[]`

## Concepts clés

### String.split()

Sépare une chaîne en tableau selon un séparateur :

```typescript
"a,b,c".split(',');  // ["a", "b", "c"]
"ligne1\nligne2".split('\n');  // ["ligne1", "ligne2"]
```

### Objets avec clés dynamiques

```typescript
const key = "name";
const obj: CsvRow = {};
obj[key] = "Alice";  // { name: "Alice" }
```

### Array.filter()

Supprime les éléments vides ou invalides :

```typescript
const lines = ["line1", "", "line2", ""];
const nonEmpty = lines.filter(line => line.trim() !== "");
// ["line1", "line2"]
```

## Ressources

- [MDN - String.prototype.split()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split)
- [MDN - Array.prototype.filter()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN - Computed property names](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Object_initializer#computed_property_names)

## Conseils

1. Commencez par gérer le cas simple (CSV bien formé)
2. Testez avec un CSV de 2-3 lignes
3. Ajoutez ensuite la gestion des cas limites (texte vide, lignes vides)
4. Cette version simplifiée ne gère **pas** les virgules dans les champs - c'est intentionnel

## Note importante

Ce parser est **volontairement simplifié** pour se concentrer sur les concepts de base. Un parser CSV production devrait gérer :
- Les guillemets pour les champs contenant des virgules
- Les guillemets échappés (`""` dans un champ)
- Différents séparateurs (`;`, `\t`)
- Les retours à la ligne dans les champs

Pour ces cas complexes, utilisez des bibliothèques comme `papaparse` ou `csv-parser`.
