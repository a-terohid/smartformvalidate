/**
 * Built-in schema definition for user role field.
 * Used to validate a user's assigned role within the system.
 */
const ROLE_OPTIONS = ['admin', 'manager', 'editor', 'user', 'guest'];
export const roleFieldSchema = {
    fieldType: "role",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional: user can have any role including guest */
            isEnum: ROLE_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Only roles up to 'editor' are allowed in normal validation */
            isEnum: ROLE_OPTIONS.slice(0, 4)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Only main roles allowed: admin or user */
            isEnum: ['admin', 'user']
        }
    }
};
