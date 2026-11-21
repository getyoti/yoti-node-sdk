export default RequiredIdDocument;
declare class RequiredIdDocument extends RequiredDocument {
    /**
     * @param {DocumentFilter} filter
     */
    constructor(filter: DocumentFilter);
    /** @private */
    private filter;
}
import RequiredDocument from './required.document.js';
import DocumentFilter from './document.filter.js';
