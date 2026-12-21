export default RequestedSupplementaryDocTextExtractionTask;
/**
 * Requests that a SupplementaryTextExtractionTask be applied to each Document
 *
 * @class RequestedSupplementaryDocTextExtractionTask
 */
declare class RequestedSupplementaryDocTextExtractionTask extends RequestedTask {
    /**
     * @param {RequestedSupplementaryTextExtractionConfig} config
     */
    constructor(config: RequestedSupplementaryTextExtractionConfig);
}
import RequestedTask from './requested.task.js';
import RequestedSupplementaryTextExtractionConfig from './requested.supplementary.doc.text.extraction.config.js';
