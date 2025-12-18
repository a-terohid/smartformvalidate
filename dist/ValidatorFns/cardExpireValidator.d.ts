import { ValidatorFn } from "../type";
/**
 * cardExpireValidator
 *
 * Description:
 * Validates a credit/debit card expiration date in MM/YY format.
 * Can also enforce a minimum validity period in months.
 *
 * RuleConfig example: { minMonthsAhead: 3 }
 */
export declare const cardExpireValidator: ValidatorFn<string, {
    minMonthsAhead?: number;
}>;
