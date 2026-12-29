export default IdDocumentResourceResponse;
declare class IdDocumentResourceResponse extends ResourceResponse {
    /** @private */
    private documentType;
    /** @private */
    private issuingCountry;
    /** @private */
    private provider;
    /** @private */
    private pages;
    /** @private */
    private documentFields;
    /** @private */
    private documentIdPhoto;
    /** @private */
    private expandedDocumentFields;
    /**
     * @returns {string}
     */
    getDocumentType(): string;
    /**
     * @returns {string}
     */
    getIssuingCountry(): string;
    /**
     * @returns {string}
     */
    getProvider(): string;
    /**
     * @returns {PageResponse[]}
     */
    getPages(): PageResponse[];
    /**
     * @returns {DocumentFieldsResponse}
     */
    getDocumentFields(): DocumentFieldsResponse;
    /**
     * @returns {DocumentIdPhotoResponse}
     */
    getDocumentIdPhoto(): DocumentIdPhotoResponse;
    /**
     * @returns {ExpandedDocumentFieldsResponse}
     */
    getExpandedDocumentFields(): ExpandedDocumentFieldsResponse;
    /**
     * @returns {TextExtractionTaskResponse[]}
     */
    getTextExtractionTasks(): TextExtractionTaskResponse[];
}
import ResourceResponse from './resource.response.js';
import PageResponse from './page.response.js';
import DocumentFieldsResponse from './document.fields.response.js';
import DocumentIdPhotoResponse from './document.id.photo.response.js';
import ExpandedDocumentFieldsResponse from './expanded.document.fields.response.js';
import TextExtractionTaskResponse from './text.extraction.task.response.js';
