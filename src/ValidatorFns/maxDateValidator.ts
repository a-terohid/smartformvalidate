import { ValidatorFn, FieldError } from "../type";

/**
 * Helper function to calculate relative dates from strings like 'today', '6_months_ago', '7_days_ago'.
 */
function calculateRelativeDate(configString: string): Date | null {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // set to the beginning of the day

    if (configString === 'today' || configString === 'now') {
        return today;
    }

    // Pattern: X_months_ago
    const monthsAgoMatch = configString.match(/^(\d+)_months_ago$/);
    if (monthsAgoMatch) {
        const months = parseInt(monthsAgoMatch[1], 10);
        const pastDate = new Date(today);
        pastDate.setMonth(today.getMonth() - months);
        return pastDate;
    }

    // Pattern: X_days_ago
    const daysAgoMatch = configString.match(/^(\d+)_days_ago$/);
    if (daysAgoMatch) {
        const days = parseInt(daysAgoMatch[1], 10);
        const pastDate = new Date(today);
        pastDate.setDate(today.getDate() - days);
        return pastDate;
    }

    // Additional relative date keywords can be added here

    return null; // unknown keyword
}

/**
 * maxDateValidator
 *
 * Validates that a given date string is not after the maximum allowed date.
 * Config examples: '2099-12-31', 'today', '3_months_ago'
 */
export const maxDateValidator: ValidatorFn<string, string> = (value, maxDateString): FieldError | null => {
    if (!value) return null;

    // --- 1. Calculate the maximum allowed date ---
    let maxDate: Date;

    const relativeDate = calculateRelativeDate(maxDateString);
    if (relativeDate) {
        maxDate = relativeDate;
    } else {
        // Fixed date string
        maxDate = new Date(maxDateString);
        if (isNaN(maxDate.getTime())) {
            console.error(`maxDateValidator: Invalid date string provided: ${maxDateString}`);
            return null;
        }
    }

    const valueDate = new Date(value);

    // --- 2. Compare dates ---
    if (valueDate > maxDate) {
        const readableMaxDate = maxDate.toLocaleDateString('en-US');
        return {
            rule: 'maxDate',
            code: 'DATE_TOO_LATE',
            message: `Date cannot be after ${readableMaxDate}.`,
            suggestion: `Please select a date on or before ${readableMaxDate}.`
        };
    }

    return null;
};