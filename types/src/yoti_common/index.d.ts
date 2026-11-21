export function requestCanSendPayload(httpMethod: any): boolean;
export function getRSASignatureForMessage(message: any, pem: any): string;
export function getAuthKeyFromPem(pem: any): any;
export function decryptUserProfile(receipt: any, pem: any): {
    attributes: any[];
};
export function decryptApplicationProfile(receipt: any, pem: any): {
    attributes: any[];
};
export function parseExtraData(receipt: any, pem: any): import("./../data_type/attribute.issuance.details.js").default[];
export function decryptAESGCM(cipherText: any, tag: any, iv: any, secret: any): Buffer<ArrayBuffer>;
export function decryptAESCBC(cipherText: any, iv: any, secret: any): Buffer<ArrayBuffer>;
export function decryptAsymmetric(cipherText: any, pem: any): Buffer<ArrayBuffer>;
export function decomposeAESGCMCipherText(secret: any, tagSize?: number): {
    cipherText: any;
    tag: any;
};
export type AttributeIssuanceDetails = import("./../data_type/attribute.issuance.details.js").default;
