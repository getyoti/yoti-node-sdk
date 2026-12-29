export default DataEntryConverter;
export type AttributeIssuanceDetails = import("./../../data_type/attribute.issuance.details.js").default;
/**
 * @typedef {import('./../../data_type/attribute.issuance.details.js').default} AttributeIssuanceDetails
 */
declare class DataEntryConverter {
    /**
     * @param type
     * @param value
     * @returns {AttributeIssuanceDetails|undefined}
     */
    static convertValue(type: any, value: any): AttributeIssuanceDetails | undefined;
}
