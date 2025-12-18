import { ValidatorFn } from "../type";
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
export declare const isCoordinateValidator: ValidatorFn;
