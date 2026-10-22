export default SingleTokenStrategy;
/**
 * Bearer token authentication strategy.
 *
 * @class SingleTokenStrategy
 */
declare class SingleTokenStrategy extends AuthStrategy {
    /**
     * @param {string} token
     */
    constructor(token: string);
    /** @protected */
    protected token: string;
    /**
     * @returns {{Authorization: string}}
     */
    createAuthHeaders(): {
        Authorization: string;
    };
    createQueryParams(): {};
}
import AuthStrategy from './auth.strategy.js';
