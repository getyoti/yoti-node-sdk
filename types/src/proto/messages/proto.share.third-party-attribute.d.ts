declare namespace _default {
    /**
     * @typedef {Object} Definition
     * @property {string} name
     *
     * @typedef {Object} IssuingAttributes
     * @property {string} expiryDate
     * @property {Definition[]} definitions
     *
     * @returns {{issuanceToken: Buffer, issuingAttributes:IssuingAttributes }}
     */
    function decodeThirdPartyAttribute(binaryData: any): {
        issuanceToken: Buffer;
        issuingAttributes: {
            expiryDate: string;
            definitions: {
                name: string;
            }[];
        };
    };
}
export default _default;
