export default DocumentRestrictionsFilter;
export type AllowedProvider = import("./../allowed.provider.js").default;
/**
 * @typedef {import('./../allowed.provider.js').default} AllowedProvider
 */
declare class DocumentRestrictionsFilter extends DocumentFilter {
    /**
     * @param {string} inclusion
     * @param {DocumentRestriction[]} documents
     * @param {Boolean} allowExpiredDocuments
     * @param {Boolean} allowNonLatinDocuments
     * @param {boolean} allowDigitalIds
     * @param {AllowedProvider[]} allowedProviders
     */
    constructor(inclusion: string, documents: DocumentRestriction[], allowExpiredDocuments: boolean, allowNonLatinDocuments: boolean, allowDigitalIds: boolean, allowedProviders: AllowedProvider[]);
    /** @private */
    private inclusion;
    /** @private */
    private documents;
}
import DocumentFilter from '../document.filter.js';
import DocumentRestriction from './document.restriction.js';
