/**
 * Contract File field schema.
 *
 * Description:
 * Manages the upload and validation of contract documents.
 * Ensures proper format, file size, and conditional requirement based on contract status.
 */
export const contractFileFieldSchema = {
    fieldType: "contractFile",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL to the contract file
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Only PDF format
             * - Max file size: 10 MB
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'], maxFileSize: 10485760 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF format
             * - Conditionally required if contractStatus is 'Signed'
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] },
            requiredIf: { field: 'contractStatus', value: 'Signed' }
        }
    }
};
