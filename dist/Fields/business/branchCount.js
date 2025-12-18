/**
 * Branch count field schema.
 *
 * Represents the number of branches or offices of a company.
 * Validation rules vary by strictness: soft, normal, strict.
 */
export const branchCountFieldSchema = {
    fieldType: 'branchCount',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            isNumber: true,
            isInteger: true,
            minNumber: 0 // Minimum 0 branches
        },
        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 1,
            maxNumber: 100 // Maximum reasonable branches
        },
        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 2,
            maxNumber: 50 // Upper limit for strict validation
        }
    }
};
