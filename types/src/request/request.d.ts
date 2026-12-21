export default YotiRequest;
/**
 * Represents a HTTP request message.
 *
 * @class YotiRequest
 */
declare class YotiRequest {
    /**
     * @param {string} method
     * @param {string} url
     * @param {Object.<string, string>} headers
     * @param {import('./payload.js').default|null} [payload]
     * @param {(() => string|Promise<string>)|null} [signMessage] Signs the request on execute.
     */
    constructor(method: string, url: string, headers: {
        [x: string]: string;
    }, payload?: import("./payload.js").default | null, signMessage?: (() => string | Promise<string>) | null);
    /** @private */
    private method;
    /** @private */
    private payload;
    /** @private */
    private url;
    /** @private */
    private headers;
    /** @private */
    private signMessage;
    /**
     * @returns {string}
     */
    getMethod(): string;
    /**
     * @returns {string}
     */
    getUrl(): string;
    /**
     * @returns {import('./payload.js').default|null}
     */
    getPayload(): import("./payload.js").default | null;
    /**
     * @returns {Object.<string, string>}
     */
    getHeaders(): {
        [x: string]: string;
    };
    /**
     * Executes the request.
     *
     * @param {boolean} buffer Return the response as a Buffer.
     *
     * @returns {Promise} Resolves {YotiResponse}
     */
    execute(buffer?: boolean): Promise<any>;
}
