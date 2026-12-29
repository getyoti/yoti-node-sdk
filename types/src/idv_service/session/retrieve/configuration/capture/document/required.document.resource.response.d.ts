export default RequiredDocumentResourceResponse;
export type RequestedTaskResponse = import("../task/requested.task.response.js").default;
declare class RequiredDocumentResourceResponse extends RequiredResourceResponse {
    /** @private */
    private requestedTasks;
    /**
     * Returns any tasks that need to be completed as part of the document
     * requirement.
     *
     * @return {RequestedTaskResponse[]}
     */
    getRequestedTasks(): RequestedTaskResponse[];
}
import RequiredResourceResponse from '../required.resource.response.js';
