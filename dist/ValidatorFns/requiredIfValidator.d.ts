import { ValidatorFn } from "../type";
/**
 * Conditionally requires a field based on another field's value.
 *
 * Config example:
 * { field: 'paymentStatus', value: 'Refunded', isRequired: true }
 * - The current field becomes required if formData[field] === value.
 */
export declare const requiredIfValidator: ValidatorFn<any, {
    field: string;
    value: any;
    isRequired?: boolean;
}>;
