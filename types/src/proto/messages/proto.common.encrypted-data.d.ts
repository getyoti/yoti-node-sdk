declare namespace _default {
    /**
     * @param {Uint8Array} binaryData
     * @returns {{cipherText: string, iv: string}}
     */
    function decodeEncryptedData(binaryData: Uint8Array): {
        cipherText: string;
        iv: string;
    };
    function encodeEncryptedData(notificationData: any): Uint8Array<ArrayBufferLike>;
}
export default _default;
