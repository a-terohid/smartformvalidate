import { ValidatorFn } from "../type";
declare type NationalCompanyIdConfig = {
    country: string;
    type: string;
    length?: number | number[];
    regex?: RegExp;
    checksum?: (value: string) => boolean;
};
/**
 * isNationalCompanyIdValidator
 *
 * Description:
 * Validates national or company identifiers based on country-specific rules.
 * Can validate format, length, and optional checksum.
 *
 * RuleConfig: NationalCompanyIdConfig
 */
export declare const isNationalCompanyIdValidator: ValidatorFn<string, NationalCompanyIdConfig>;
export {};
