export default ExtraDataConverter;
export type AttributeIssuanceDetails = import("./../../data_type/attribute.issuance.details.js").default;
/**
 * @typedef {import('./../../data_type/attribute.issuance.details.js').default} AttributeIssuanceDetails
 */
declare class ExtraDataConverter {
    /**
     * @param {Buffer} extraDataBytes
     * @returns {(AttributeIssuanceDetails|undefined)[]|undefined}
     */
    static convertExtraData(extraDataBytes: Buffer): (AttributeIssuanceDetails | undefined)[] | undefined;
}
