import { ValidatorFn, FieldError } from "../type";

/**
 * Conditionally requires a field based on another field's value.
 * 
 * Config example:
 * { field: 'paymentStatus', value: 'Refunded', isRequired: true }
 * - The current field becomes required if formData[field] === value.
 */
export const requiredIfValidator: ValidatorFn<any, { field: string, value: any, isRequired?: boolean }> = (
    value,
    config,
    context
): FieldError | null => {

    // Guard: invalid config or missing formData
    if (!config || typeof config !== 'object' || !config.field || !context) return null;

   const { field: controllingField, value: requiredValue, isRequired = true } = config;
  const { formData } = context;

  if (!formData) return null;

  const controllingFieldValue = formData[controllingField];

  const conditionMet = controllingFieldValue === requiredValue;

    // If condition is met and field is required
    if (conditionMet && isRequired) {
        if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) {
            return {
                rule: 'requiredIf',
                code: 'REQUIRED_BY_CONDITION',
                message: `This field is required because '${controllingField}' is set to '${requiredValue}'.`,
                suggestion: 'Please fill in this field.'
            };
        }
    }

    return null;
};