import { ValidatorFn } from "../type";
/**
 * Repository for all available validators.
 * Key: rule name used in FieldSchema
 * Value: actual validator function
 */
export declare const availableValidators: Record<string, ValidatorFn>;
