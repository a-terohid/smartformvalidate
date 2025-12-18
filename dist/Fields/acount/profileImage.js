/**
 * Built-in schema definition for profile image field.
 * Validates the uploaded image URL and file type/size.
 */
export const profileImageFieldSchema = {
    fieldType: "profileImage",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Ensure value is a URL and file type is JPG or PNG */
            isUrl: true,
            isFileType: { allowedExtensions: ["jpg", "png"] }
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Must be a URL with JPG/PNG  */
            isUrl: true,
            isFileType: { allowedExtensions: ["jpg", "png"] }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Must be a URL with JPG/PNG*/
            isUrl: true,
            isFileType: { allowedExtensions: ["jpg", "png"] }
        }
    }
};
