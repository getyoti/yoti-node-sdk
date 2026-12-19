export default OAuthTokenStrategy;
/**
 * Bearer token authentication strategy.
 *
 * @class OAuthTokenStrategy
 */
declare class OAuthTokenStrategy extends SingleTokenStrategy {
    /**
     * @param {AuthTokenGenerator} authTokenGenerator
     * @param {string[]} scopes
     */
    constructor(authTokenGenerator: AuthTokenGenerator, scopes: string[]);
    /** @private */
    private tokenGenerator;
    scopes: string[];
    /** @private {Date|null} */
    private tokenExpiry;
    /** @private {Promise<any>|null} */
    private tokenPromise;
    /** @private {NodeJS.Timeout|null} */
    private tokenRenewalTimer;
    /**
     * @private
     * @return {Promise<string>}
     */
    private getToken;
    hasToken(): Promise<boolean>;
}
import SingleTokenStrategy from './single.token.strategy.js';
import AuthTokenGenerator from './auth.token.generator.js';
