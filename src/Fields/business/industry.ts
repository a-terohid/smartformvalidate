import { FieldSchema } from "../../type";

const INDUSTRY_OPTIONS = [
    'Technology', 
    'Finance', 
    'Manufacturing', 
    'Retail', 
    'Healthcare', 
    'Education'
];

/**
 * Industry field schema.
 *
 * Represents the primary industry or sector of the company.
 * Used for:
 * - Classification of companies
 * - Targeted reporting and analytics
 * - Regulatory or compliance segmentation
 */
export const industryFieldSchema: FieldSchema = {
    fieldType: "industry",
    defaultLevel: "normal",

    rules: {
        /**
         * Soft validation:
         * - Allows selection from predefined industry options
         * - Suitable for optional or draft forms
         */
        soft: { 
            isEnum: INDUSTRY_OPTIONS 
        },

        /**
         * Normal validation:
         * - Required for registered companies
         * - Must be one of the predefined options
         */
        normal: { 
            required: true, 
            isEnum: INDUSTRY_OPTIONS 
        },

        /**
         * Strict validation:
         * - Enforces selection from key industries only
         * - Intended for enterprise-level or verified companies
         */
        strict: { 
            required: true, 
            isEnum: ['Technology', 'Finance', 'Manufacturing'] 
        }
    }
};