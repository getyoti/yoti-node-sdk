export default RequiredIdDocumentBuilder;
declare class RequiredIdDocumentBuilder {
    /**
     * @param {DocumentFilter} filter
     *
     * @returns {this}
     */
    withFilter(filter: DocumentFilter): this;
    filter: DocumentFilter;
    /**
     * @returns {RequiredIdDocument}
     */
    build(): RequiredIdDocument;
}
import DocumentFilter from './document.filter.js';
import RequiredIdDocument from './required.id.document.js';
