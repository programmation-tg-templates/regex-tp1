// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { parseSimpleCsv } from '../index';

describe('Exercice 5 : Parsing de fichier CSV', () => {
	test('parse un CSV simple avec 3 colonnes', () => {
		const csv = `name,age,city
Alice,25,Paris
Bob,30,Lyon`;
		const result = parseSimpleCsv(csv);
		expect(result).toEqual([
			{ name: "Alice", age: "25", city: "Paris" },
			{ name: "Bob", age: "30", city: "Lyon" }
		]);
	});

	test('retourne un tableau vide pour un texte vide', () => {
		expect(parseSimpleCsv("")).toEqual([]);
	});

	test('parse un CSV avec 2 colonnes', () => {
		const csv = `product,price
Laptop,999
Mouse,25`;
		const result = parseSimpleCsv(csv);
		expect(result).toEqual([
			{ product: "Laptop", price: "999" },
			{ product: "Mouse", price: "25" }
		]);
	});

	test('ignore les lignes vides', () => {
		const csv = `name,age

Alice,25

Bob,30
`;
		const result = parseSimpleCsv(csv);
		expect(result).toEqual([
			{ name: "Alice", age: "25" },
			{ name: "Bob", age: "30" }
		]);
	});
});
