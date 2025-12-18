/**
 * Supported home ownership statuses.
 * Represents the legal or practical relationship between the user and the residence.
 */
const HOME_OWNERSHIP_STATUSES = [
    "Owner",
    "Renter",
    "Living with Family",
    "Company Provided"
];
/**
 * Schema definition for home ownership field.
 * Used to determine residential stability and responsibility.
 */
export const homeOwnershipFieldSchema = {
    /** Unique identifier for home ownership field */
    fieldType: "homeOwnership",
    /**
     * Normal validation is used by default since
     * ownership status is usually required for address-related flows.
     */
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation allows all supported ownership types.
             * Suitable for optional or early data collection steps.
             */
            isEnum: HOME_OWNERSHIP_STATUSES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation restricts the field to the most
             * commonly reported ownership statuses.
             */
            required: true,
            isEnum: [
                "Owner",
                "Renter",
                "Living with Family"
            ]
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation allows only clear legal ownership cases.
             * Used in verification, credit, or compliance-related flows.
             */
            required: true,
            isEnum: [
                "Owner",
                "Renter"
            ]
        }
    }
};
