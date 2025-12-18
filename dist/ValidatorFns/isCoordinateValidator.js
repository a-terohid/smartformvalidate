/**
 * isCoordinateValidator
 *
 * Description:
 * Validates that a numeric value is a valid geographical coordinate.
 * Can validate either latitude or longitude depending on the ruleConfig.
 *
 * Parameters:
 * - value: The value to validate
 * - type: 'latitude' or 'longitude'
 * - formData: Optional, the whole form data for cross-field validation
 *
 * Rules:
 * - Latitude must be between -90 and 90
 * - Longitude must be between -180 and 180
 */
export const isCoordinateValidator = (value, type, formData) => {
    // Skip validation if value is not a number
    if (typeof value !== 'number' || isNaN(value))
        return null;
    // Set coordinate boundaries
    let min, max, code;
    if (type === 'latitude') {
        min = -90;
        max = 90;
        code = 'INVALID_LATITUDE';
    }
    else if (type === 'longitude') {
        min = -180;
        max = 180;
        code = 'INVALID_LONGITUDE';
    }
    else {
        // Unsupported type, skip validation
        return null;
    }
    // Check if value is within range
    if (value < min || value > max) {
        return {
            rule: 'isCoordinateValid',
            code,
            message: `${type} value must be between ${min} and ${max} degrees.`,
            suggestion: `Ensure the value respects the geographical limits for ${type}.`
        };
    }
    return null;
};
