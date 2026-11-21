export default RequestedTextExtractionTask;
/**
 * Requests that a TextExtractionTask be applied to each Document
 *
 * @class RequestedTextExtractionTask
 */
declare class RequestedTextExtractionTask extends RequestedTask {
    /**
     * @param {RequestedTextExtractionConfig} config
     */
    constructor(config: RequestedTextExtractionConfig);
}
import RequestedTask from './requested.task.js';
import RequestedTextExtractionConfig from './requested.text.extraction.config.js';
