export default DigitalIdShareResponse;
declare class DigitalIdShareResponse {
    constructor(response: any);
    /** @private */
    private id;
    /** @private */
    private documentType;
    /** @private */
    private issuingCountry;
    /** @private */
    private provider;
    /** @private */
    private createdAt;
    /** @private */
    private lastUpdated;
    /** @private */
    private resourceId;
    error: DigitalIdShareErrorResponse;
    /**
     * @returns {string}
     */
    getId(): string;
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
     * @returns {YotiDate}
     */
    getCreatedAt(): YotiDate;
    /**
     * @returns {YotiDate}
     */
    getLastUpdated(): YotiDate;
    /**
     * @returns {string|undefined}
     */
    getResourceId(): string | undefined;
    /**
     * @returns {DigitalIdShareErrorResponse|undefined}
     */
    getError(): DigitalIdShareErrorResponse | undefined;
}
import DigitalIdShareErrorResponse from './digital.id.share.error.response.js';
import YotiDate from '../../../data_type/date.js';
