/**
 * Helper function to calculate relative dates from strings like:
 * 'today', 'tomorrow', '6_months_ago', '7_days_from_now', etc.
 */
function calculateRelativeDate(configString) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // 1. Fixed keywords
    if (configString === 'today' || configString === 'now')
        return today;
    if (configString === 'tomorrow') {
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        return tomorrow;
    }
    // 2. Past patterns (X_months_ago / X_days_ago)
    const matchAgo = configString.match(/^(\d+)_(months|days)_ago$/);
    if (matchAgo) {
        const value = parseInt(matchAgo[1], 10);
        const unit = matchAgo[2];
        const pastDate = new Date(today);
        if (unit === 'months')
            pastDate.setMonth(today.getMonth() - value);
        if (unit === 'days')
            pastDate.setDate(today.getDate() - value);
        return pastDate;
    }
    // 3. Future patterns (X_months_from_now / X_days_from_now)
    const matchFromNow = configString.match(/^(\d+)_(months|days)_from_now$/);
    if (matchFromNow) {
        const value = parseInt(matchFromNow[1], 10);
        const unit = matchFromNow[2];
        const futureDate = new Date(today);
        if (unit === 'months')
            futureDate.setMonth(today.getMonth() + value);
        if (unit === 'days')
            futureDate.setDate(today.getDate() + value);
        return futureDate;
    }
    return null; // Unknown keyword
}
/**
 * minDateValidator
 *
 * Validates that a given date string is not before the minimum allowed date.
 * Config examples: '2020-01-01', 'today', '6_months_from_now'
 */
export const minDateValidator = (value, minDateString) => {
    if (!value)
        return null;
    // --- 1. Calculate the minimum allowed date ---
    let minDate;
    const relativeDate = calculateRelativeDate(minDateString);
    if (relativeDate) {
        minDate = relativeDate;
    }
    else {
        // Fixed date string
        minDate = new Date(minDateString);
        if (isNaN(minDate.getTime())) {
            console.error(`minDateValidator: Invalid date string provided: ${minDateString}`);
            return null;
        }
    }
    const valueDate = new Date(value);
    // --- 2. Compare dates ---
    if (valueDate < minDate) {
        const readableMinDate = minDate.toLocaleDateString('en-US');
        return {
            rule: 'minDate',
            code: 'DATE_TOO_EARLY',
            message: `The date cannot be before ${readableMinDate}.`,
            suggestion: `Please select a date on or after ${readableMinDate}.`
        };
    }
    return null;
};
