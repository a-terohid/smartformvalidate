/**
 * Built-in schema definition for accountStatus field.
 * Represents the current status of a user's account.
 */
const ACCOUNT_STATUS_OPTIONS = ['Active', 'Suspended', 'Locked', 'Banned', 'Pending Verification'];
export const accountStatusFieldSchema = {
    fieldType: "accountStatus",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional field; any status is allowed */
            isEnum: ACCOUNT_STATUS_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            /** Allows only Active, Suspended, or Locked */
            isEnum: ACCOUNT_STATUS_OPTIONS.slice(0, 3)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            /** Only Active or Locked accounts allowed */
            isEnum: ['Active', 'Locked']
        }
    }
};
