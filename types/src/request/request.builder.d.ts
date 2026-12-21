export default RequestBuilder;
/**
 * Receives the message to sign and returns its base64 RSA-SHA256 signature.
 */
export type RequestSigner = (message: string) => string | Promise<string>;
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
     */
    withPemString(pem: string): RequestBuilder;
    pem: string;
    /**
     * @param {string} filePath
     *
     * @returns {RequestBuilder}
     */
    withPemFilePath(filePath: string): RequestBuilder;
    /**
     * Signs the request with a custom signer instead of a PEM (e.g. a KMS, HSM
     * or remote key service). The signer is called when the request is executed.
     *
     * @param {RequestSigner} signer
     *
     * @returns {RequestBuilder}
     */
    withSigner(signer: RequestSigner): RequestBuilder;
    signer: RequestSigner;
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
     * Default request headers.
     *
     * @param {string|null} messageSignature null when a signer signs the request on execute.
     */
    getDefaultHeaders(messageSignature: string | null): {
        'X-Yoti-SDK': string;
        'X-Yoti-SDK-Version': string;
        Accept: string;
    };
    /**
     * @returns {YotiRequest}
     */
    build(): YotiRequest;
}
import YotiRequest from './request.js';
