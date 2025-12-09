// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { isValidDate } from '../index';

describe('Exercice 1 : Validation de format de date', () => {
	test('accepte une date valide avec séparateur /', () => {
		expect(isValidDate("01/12/2025")).toBe(true);
	});

	test('rejette une date avec un jour à 1 chiffre', () => {
		expect(isValidDate("1/12/2025")).toBe(false);
	});

	test('accepte une date valide avec séparateur -', () => {
		expect(isValidDate("31-12-2025")).toBe(true);
	});

	test('rejette une date avec séparateurs mixtes', () => {
		expect(isValidDate("01-12/2025")).toBe(false);
	});
});
