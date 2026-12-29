export default ExtraData;
declare class ExtraData {
    /**
     * @param {Object[]} dataEntries
     */
    constructor(dataEntries?: any[]);
    /** @private */
    private attributeIssuanceDetails;
    /**
     * @returns {AttributeIssuanceDetails}
     */
    getAttributeIssuanceDetails(): AttributeIssuanceDetails;
}
import AttributeIssuanceDetails from '../../data_type/attribute.issuance.details.js';
