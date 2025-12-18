/**
 * Supported residence types.
 * These values are intentionally explicit to avoid ambiguous housing categories.
 */
const RESIDENCE_TYPES = [
    "Apartment",
    "House/Villa",
    "Studio",
    "Duplex",
    "Official Residence"
];
/**
 * Schema definition for residence type field.
 * Represents the general category of the user's living place.
 */
export const residenceTypeFieldSchema = {
    /** Unique identifier for residence type field */
    fieldType: "residenceType",
    /**
     * Default validation level.
     * Normal is chosen since residence type is commonly required
     * for address clarity and logistics.
     */
    defaultLevel: "normal",
    /**
     * Validation rules by strictness level.
     */
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation allows any predefined residence type.
             * Used in early steps or optional address collection.
             */
            isEnum: RESIDENCE_TYPES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation requires a common residential type.
             * Limits choices to the most frequently used categories.
             */
            required: true,
            isEnum: [
                "Apartment",
                "House/Villa",
                "Studio"
            ]
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation enforces only the most standard
             * and easily verifiable residence types.
             * Typically used for compliance or risk-sensitive flows.
             */
            required: true,
            isEnum: [
                "Apartment",
                "House/Villa"
            ]
        }
    }
};
