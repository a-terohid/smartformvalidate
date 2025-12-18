/**
 * Built-in schema definition for authProvider field.
 * Specifies the authentication method used by the user.
 */
const AUTH_PROVIDER_OPTIONS = ['Email/Password', 'Google', 'Apple', 'SAML', 'LDAP'];
export const authProviderFieldSchema = {
    fieldType: "authProvider",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional field; allows any provider */
            isEnum: AUTH_PROVIDER_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            /** Allows common providers: Email/Password, Google, Apple */
            isEnum: AUTH_PROVIDER_OPTIONS.slice(0, 3)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            /** Only internal Email/Password login allowed */
            isEnum: ['Email/Password']
        }
    }
};
