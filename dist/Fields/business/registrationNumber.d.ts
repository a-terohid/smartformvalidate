import { FieldSchema } from "../../type";
/**
 * Company registration number field schema.
 *
 * This schema validates legal entity registration numbers
 * based on country-specific rules.
 *
 * Current configuration:
 * - Country: UK (England)
 * - Identifier: Companies House Registration Number
 */
export declare const registrationNumberFieldSchema: FieldSchema;
