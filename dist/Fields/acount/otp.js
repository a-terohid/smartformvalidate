/**
 * Built-in schema definition for OTP (One-Time Password) field.
 * Ensures numeric code with exact length depending on strictness level.
 */
export const otpFieldSchema = {
    fieldType: "otp",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Soft validation: numeric, integer, minimum 4 digits */
            isNumber: true,
            isInteger: true,
            minLength: 4
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Numeric, integer, exactly 6 digits */
            isNumber: true,
            isInteger: true,
            minLength: 6,
            maxLength: 6
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Numeric, integer, exactly 6 digits */
            isNumber: true,
            isInteger: true,
            minLength: 6,
            maxLength: 6
        }
    }
};
