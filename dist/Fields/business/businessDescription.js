/**
 * Business Description field schema.
 *
 * Description:
 * Provides a detailed overview of the company's activities, products, or services.
 * Useful for business verification, marketing, and regulatory purposes.
 */
export const businessDescriptionFieldSchema = {
    fieldType: "businessDescription",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string
             * - Minimum length ensures a basic description is provided
             */
            isString: true,
            minLength: 20
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Provides a reasonable length for detailed description
             * - Max length prevents excessively long text
             */
            required: true,
            isString: true,
            minLength: 50,
            maxLength: 1000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Ensures a comprehensive description
             * - Can enforce content rules such as prohibited words
             */
            required: true,
            isString: true,
            minLength: 100,
            maxLength: 500,
            // mustExclude: ['porn', 'gambling'] // prohibited keywords for strict validation
        }
    }
};
