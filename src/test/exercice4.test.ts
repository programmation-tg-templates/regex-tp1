// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { validatePassword } from '../index';

describe('Exercice 4 : Validation de mot de passe avec feedback', () => {
	test('valide un mot de passe respectant tous les critères', () => {
		const result = validatePassword("Secure123!");
		expect(result.isValid).toBe(true);
		expect(result.hasMinLength).toBe(true);
		expect(result.hasUppercase).toBe(true);
		expect(result.hasLowercase).toBe(true);
		expect(result.hasDigit).toBe(true);
		expect(result.hasSpecialChar).toBe(true);
		expect(result.errors).toBe("");
	});

	test('détecte un mot de passe trop court', () => {
		const result = validatePassword("Ab3!");
		expect(result.isValid).toBe(false);
		expect(result.hasMinLength).toBe(false);
		expect(result.errors).toContain("au moins 8 caractères");
	});

	test('détecte l\'absence de majuscule', () => {
		const result = validatePassword("abcdef123!");
		expect(result.isValid).toBe(false);
		expect(result.hasUppercase).toBe(false);
		expect(result.errors).toContain("majuscule");
	});

	test('détecte plusieurs critères manquants', () => {
		const result = validatePassword("abcdefgh");
		expect(result.isValid).toBe(false);
		expect(result.hasUppercase).toBe(false);
		expect(result.hasDigit).toBe(false);
		expect(result.hasSpecialChar).toBe(false);
	});
});
