// ============================================================================
// EXERCICE 1 : Validation de format de date
// ============================================================================

/**
 * Valide qu'une chaîne correspond au format de date dd/mm/yyyy ou dd-mm-yyyy
 *
 * @param dateStr - Chaîne de caractères à valider
 * @returns true si le format est valide, false sinon
 *
 * @example
 * isValidDate("01/12/2025")  // true
 * isValidDate("31-12-2025")  // true
 * isValidDate("1/12/2025")   // false (jour à 1 chiffre)
 */
export function isValidDate(dateStr: string): boolean {
	throw new Error("À implémenter");
}

// ============================================================================
// EXERCICE 2 : Validation d'adresse email
// ============================================================================

/**
 * Valide qu'une chaîne correspond à un format d'email valide (simplifié)
 *
 * @param email - Chaîne de caractères à valider
 * @returns true si l'email est valide, false sinon
 *
 * @example
 * isValidEmail("user@example.com")  // true
 * isValidEmail("user@example")      // false
 */
export function isValidEmail(email: string): boolean {
	throw new Error("À implémenter");
}

// ============================================================================
// EXERCICE 3 : Extraction d'heures
// ============================================================================

/**
 * Extrait toutes les heures au format hh:mm:ss depuis un texte
 *
 * @param text - Texte pouvant contenir plusieurs heures
 * @returns Tableau des heures trouvées, tableau vide si aucune
 *
 * @example
 * extractTimes("Connexion à 09:15:30")  // ["09:15:30"]
 * extractTimes("Pas d'heure ici")       // []
 */
export function extractTimes(text: string): string[] {
	throw new Error("À implémenter");
}

// ============================================================================
// EXERCICE 4 : Validation de mot de passe avec feedback
// ============================================================================

/**
 * Interface décrivant le résultat de la validation d'un mot de passe
 */
export interface PasswordValidation {
	/** Indique si le mot de passe respecte tous les critères */
	isValid: boolean;
	/** Indique si le mot de passe contient au moins 8 caractères */
	hasMinLength: boolean;
	/** Indique si le mot de passe contient au moins une majuscule */
	hasUppercase: boolean;
	/** Indique si le mot de passe contient au moins une minuscule */
	hasLowercase: boolean;
	/** Indique si le mot de passe contient au moins un chiffre */
	hasDigit: boolean;
	/** Indique si le mot de passe contient au moins un caractère spécial */
	hasSpecialChar: boolean;
	/** Message listant les critères non respectés */
	errors: string;
}

/**
 * Valide un mot de passe selon plusieurs critères et retourne un feedback détaillé
 *
 * @param password - Mot de passe à valider
 * @returns Objet contenant le détail de chaque critère
 *
 * @example
 * validatePassword("Secure123!")
 * // { isValid: true, hasMinLength: true, ..., errors: "" }
 */
export function validatePassword(password: string): PasswordValidation {
	throw new Error("À implémenter");
}

// ============================================================================
// EXERCICE 5 : Parsing de fichier CSV simplifié
// ============================================================================

/**
 * Interface représentant une ligne de données CSV
 * Les clés correspondent aux noms de colonnes (header)
 */
export interface CsvRow {
	[key: string]: string;
}

/**
 * Parse un fichier CSV simple et retourne un tableau d'objets
 *
 * @param csvText - Contenu du fichier CSV
 * @returns Tableau d'objets représentant les lignes de données
 *
 * @example
 * parseSimpleCsv("name,age\nAlice,25\nBob,30")
 * // [{ name: "Alice", age: "25" }, { name: "Bob", age: "30" }]
 */
export function parseSimpleCsv(csvText: string): CsvRow[] {
	throw new Error("À implémenter");
}
