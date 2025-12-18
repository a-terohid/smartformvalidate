/**
 * Founded year of the company.
 *
 * Validates the year the company was established.
 * Soft level allows historic years, normal and strict enforce realistic ranges.
 */
export const foundedYearFieldSchema = {
    fieldType: 'foundedYear',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            isNumber: true,
            isInteger: true,
            minNumber: 1800 // Accepts very old companies
        },
        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 1900,
            maxNumber: new Date().getFullYear() // Cannot be in the future
        },
        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 1950,
            maxNumber: new Date().getFullYear()
        }
    }
};
