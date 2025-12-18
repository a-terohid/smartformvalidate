/**
 * Built-in schema definition for theme preference field.
 * Used to validate a user's selected UI theme.
 */
const THEME_OPTIONS = ['light', 'dark', 'system'];
export const themeFieldSchema = {
    fieldType: "theme",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional: user can select any available theme including system */
            isEnum: THEME_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Soft enforcement: any theme selection allowed */
            isEnum: THEME_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Only explicit themes allowed (light or dark) */
            isEnum: THEME_OPTIONS.slice(0, 2)
        }
    }
};
