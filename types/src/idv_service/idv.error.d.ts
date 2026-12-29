export default IDVError;
export type ResponseBody = {
    message?: string;
    code?: string;
    errors?: any[];
};
export type Response = {
    body?: ResponseBody;
};
export type APIError = {
    response?: Response;
    message?: string;
};
/**
 * Signals that a problem occurred in a Yoti IDV call
 *
 * @class IDVError
 */
declare class IDVError extends Error {
    constructor(error: any);
    /** @private */
    private response;
    /** @private */
    private originalError;
    /**
     * @returns {number|null}
     */
    getResponseStatusCode(): number | null;
    /**
     * @returns {string|object|null} The parsed response body.
     */
    getResponseBody(): string | object | null;
    /**
     * @returns {APIError|Error}
     */
    getOriginalError(): APIError | Error;
}
