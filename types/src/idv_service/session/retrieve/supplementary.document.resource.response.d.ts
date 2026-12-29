export default SupplementaryDocumentResourceResponse;
declare class SupplementaryDocumentResourceResponse extends ResourceResponse {
    /** @private */
    private documentType;
    /** @private */
    private issuingCountry;
    /** @private */
    private pages;
    /** @private */
    private documentFields;
    /** @private */
    private file;
    /**
     * @returns {SupplementaryDocumentTextExtractionTaskResponse[]}
     */
    getTextExtractionTasks(): SupplementaryDocumentTextExtractionTaskResponse[];
    /**
     * @returns {string}
     */
    getDocumentType(): string;
    /**
     * @returns {string}
     */
    getIssuingCountry(): string;
    /**
     * @returns {PageResponse[]}
     */
    getPages(): PageResponse[];
    /**
     * @returns {DocumentFieldsResponse}
     */
    getDocumentFields(): DocumentFieldsResponse;
    /**
     * @returns {FileResponse}
     */
    getDocumentFile(): FileResponse;
}
import ResourceResponse from './resource.response.js';
import SupplementaryDocumentTextExtractionTaskResponse from './supplementary.document.text.extraction.task.response.js';
import PageResponse from './page.response.js';
import DocumentFieldsResponse from './document.fields.response.js';
import FileResponse from './file.response.js';
