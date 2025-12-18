import { attachmentFieldSchema } from "./documents/attachment";
import { birthCertificateFieldSchema } from "./documents/birthCertificate";
import { businessLicenseFieldSchema } from "./documents/businessLicense";
import { contractFileFieldSchema } from "./documents/contractFile";
import { coverLetterFieldSchema } from "./documents/coverLetter";
import { idCardImageFieldSchema } from "./documents/idCardImage";
import { insuranceDocumentFieldSchema } from "./documents/insuranceDocument";
import { invoiceFileFieldSchema } from "./documents/invoiceFile";
import { passportPhotoFieldSchema } from "./documents/passportPhoto";
import { profilePhotoFieldSchema } from "./documents/profilePhoto";
import { proofOfAddressFieldSchema } from "./documents/proofOfAddress";
import { resumeFieldSchema } from "./documents/resume";
import { signatureFieldSchema } from "./documents/signature";
import { taxCertificateFieldSchema } from "./documents/taxCertificate";

export const documentsFields = {
    resume: resumeFieldSchema ,
    coverLetter: coverLetterFieldSchema ,
    profilePhoto: profilePhotoFieldSchema ,
    idCardImage: idCardImageFieldSchema ,
    passportPhoto: passportPhotoFieldSchema ,
    birthCertificate: birthCertificateFieldSchema ,
    proofOfAddress: proofOfAddressFieldSchema ,
    businessLicense: businessLicenseFieldSchema ,
    taxCertificate: taxCertificateFieldSchema ,
    insuranceDocument: insuranceDocumentFieldSchema ,
    signature: signatureFieldSchema ,
    contractFile: contractFileFieldSchema ,
    invoiceFile: invoiceFileFieldSchema ,
    attachment: attachmentFieldSchema ,
}