export default RequestBuilder;
/**
 * Builds a request.
 *
 * @class RequestBuilder
 */
declare class RequestBuilder {
    /** @private */
    private headers;
    /** @private */
    private queryParams;
    /**
     * @param {string} baseUrl Base URL without trailing slashes.
     *
     * @returns {RequestBuilder}
     */
    withBaseUrl(baseUrl: string): RequestBuilder;
    baseUrl: string;
    /**
     * @param {string} endpoint Endpoint with a single leading slash.
     *
     * @returns {RequestBuilder}
     */
    withEndpoint(endpoint: string): RequestBuilder;
    endpoint: string;
    /**
     * @param {string} pem
     *
     * @returns {RequestBuilder}
     *
     * @deprecated Use .withAuthStrategy() with SignedRequestStrategy
     */
    withPemString(pem: string): RequestBuilder;
    pem: string;
    /**
     * @param {string} filePath
     *
     * @returns {RequestBuilder}
     *
     * @deprecated
     */
    withPemFilePath(filePath: string): RequestBuilder;
    /**
     * @param {Object} authStrategy
     *
     * @returns {RequestBuilder}
     */
    withAuthStrategy(authStrategy: any): RequestBuilder;
    authStrategy: any;
    /**
     * @param {string} name
     * @param {string} value
     *
     * @returns {RequestBuilder}
     */
    withHeader(name: string, value: string): RequestBuilder;
    /**
     * @param {string} method
     *
     * @returns {RequestBuilder}
     */
    withMethod(method: string): RequestBuilder;
    method: string;
    /**
     * @returns {RequestBuilder}
     */
    withGet(): RequestBuilder;
    /**
     * @returns {RequestBuilder}
     */
    withPost(): RequestBuilder;
    /**
     * @returns {RequestBuilder}
     */
    withPut(): RequestBuilder;
    /**
     * @returns {RequestBuilder}
     */
    withDelete(): RequestBuilder;
    /**
     * @param {import('./payload.js').default} payload
     *
     * @returns {RequestBuilder}
     */
    withPayload(payload: import("./payload.js").default): RequestBuilder;
    payload: import("./payload.js").default;
    /**
     * @param {string} name
     * @param {string|boolean|number} value
     *
     * @returns {RequestBuilder}
     */
    withQueryParam(name: string, value: string | boolean | number): RequestBuilder;
    /**
     * @returns {YotiRequest}
     */
    build(): YotiRequest;
}
import YotiRequest from './request.js';
