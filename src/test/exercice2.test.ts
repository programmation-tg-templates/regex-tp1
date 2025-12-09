// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { isValidEmail } from '../index';

describe('Exercice 2 : Validation d\'adresse email', () => {
	test('accepte un email valide simple', () => {
		expect(isValidEmail("user@example.com")).toBe(true);
	});

	test('rejette un email sans point dans le domaine', () => {
		expect(isValidEmail("user@example")).toBe(false);
	});

	test('accepte un email avec sous-domaine', () => {
		expect(isValidEmail("contact@mail.example.org")).toBe(true);
	});

	test('rejette un email avec espace', () => {
		expect(isValidEmail("user @example.com")).toBe(false);
	});
});
