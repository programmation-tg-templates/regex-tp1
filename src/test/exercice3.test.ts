// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { extractTimes } from '../index';

describe('Exercice 3 : Extraction d\'heures', () => {
	test('extrait une seule heure depuis un texte', () => {
		expect(extractTimes("Connexion à 14:30:25")).toEqual(["14:30:25"]);
	});

	test('retourne un tableau vide si aucune heure n\'est trouvée', () => {
		expect(extractTimes("Pas d'heure dans ce texte")).toEqual([]);
	});

	test('extrait plusieurs heures depuis un texte multiligne', () => {
		const log = `Connexion à 09:15:30
Requête API à 09:15:45
Déconnexion à 09:20:12`;
		expect(extractTimes(log)).toEqual(["09:15:30", "09:15:45", "09:20:12"]);
	});

	test('ignore les formats incomplets (sans secondes)', () => {
		expect(extractTimes("Rendez-vous à 14:30")).toEqual([]);
	});
});
