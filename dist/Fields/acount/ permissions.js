/**
 * Built-in schema definition for permissions field.
 * Represents a user's access codes, either as a simple string or structured format.
 */
export const permissionsFieldSchema = {
    fieldType: "permissions",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional string for basic representation of permissions */
            isString: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Enforce string type with minimal length */
            isString: true,
            minLength: 5
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Enforce string type and minimal length */
            isString: true,
            minLength: 10,
            /**
             * Regex to validate either JSON-like codes or comma-separated key:value pairs
             * Example: view:1,edit:2
             */
            regex: /^[\w\d:,]+$/
        }
    }
};
