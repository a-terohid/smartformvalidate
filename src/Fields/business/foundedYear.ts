import { FieldSchema } from "../../type";

/**
 * Founded year of the company.
 *
 * Validates the year the company was established.
 * Soft level allows historic years, normal and strict enforce realistic ranges.
 */
export const foundedYearFieldSchema: FieldSchema = {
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
            minNumber: 1950, // Modern companies only
            maxNumber: new Date().getFullYear()
        }
    }
};