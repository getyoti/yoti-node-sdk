export default SignedRequestStrategy;
/**
 * Signed request authentication strategy.
 *
 * @class SignedRequestStrategy
 */
declare class SignedRequestStrategy extends AuthStrategy {
    /**
     * @param {string|Buffer} pem
     */
    constructor(pem: string | Buffer);
    /** @private {string} */
    private pem;
    /**
     * @param {string} method
     * @param {string} endpointPath
     * @param {string} payloadBase64
     *
     * @returns {Object.<string, string>}
     */
    createAuthHeaders(method: string, endpointPath: string, payloadBase64: string): {
        [x: string]: string;
    };
    /**
     * @returns {Object.<string, string|number>}
     */
    createQueryParams(): {
        [x: string]: string | number;
    };
}
import AuthStrategy from './auth.strategy.js';
