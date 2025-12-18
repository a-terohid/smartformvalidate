import { FieldSchema } from "../../type";

/**
 * Company Website field schema.
 *
 * Represents the official website URL of the company.
 * Validation levels:
 * - Soft: Optional, just checks for a valid URL format.
 * - Normal: Required, URL must be valid.
 * - Strict: Required, must be a secure HTTPS URL.
 */
export const companyWebsiteFieldSchema: FieldSchema = {
    fieldType: "companyWebsite",
    defaultLevel: "normal",
    rules: {
        /**
         * Soft validation:
         * - URL format is checked
         * - Suitable for optional entries
         */
        soft: { 
            isUrl: true 
        },

        /**
         * Normal validation:
         * - URL is required
         * - Must be a valid URL
         */
        normal: { 
            required: true, 
            isUrl: true 
        },

        /**
         * Strict validation:
         * - URL is required
         * - Must be a valid URL
         * - Must include HTTPS for security
         */
        strict: { 
            required: true, 
            isUrl: true, 
            mustInclude: "https://"
        }
    }
};