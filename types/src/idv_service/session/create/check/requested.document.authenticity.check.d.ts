export default RequestedDocumentAuthenticityCheck;
/**
 * Requests creation of a DocumentAuthenticityCheck
 *
 * @class RequestedDocumentAuthenticityCheck
 */
declare class RequestedDocumentAuthenticityCheck extends RequestedCheck {
    /**
     * @param {RequestedDocumentAuthenticityConfig} config
     */
    constructor(config: RequestedDocumentAuthenticityConfig);
}
import RequestedCheck from './requested.check.js';
import RequestedDocumentAuthenticityConfig from './requested.document.authenticity.config.js';
