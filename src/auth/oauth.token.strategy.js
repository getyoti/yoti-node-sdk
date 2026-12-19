import Validation from '../yoti_common/validation.js';
import AuthTokenGenerator from './auth.token.generator.js';
import SingleTokenStrategy from './single.token.strategy.js';

const ONE_MINUTE = 60 * 1000;

/**
 * Bearer token authentication strategy.
 *
 * @class OAuthTokenStrategy
 */
class OAuthTokenStrategy extends SingleTokenStrategy {
  /**
   * @param {AuthTokenGenerator} authTokenGenerator
   * @param {string[]} scopes
   */
  constructor(authTokenGenerator, scopes) {
    super('');
    Validation.instanceOf(
      authTokenGenerator,
      AuthTokenGenerator,
      'authTokenGenerator',
    );
    /** @private */
    this.tokenGenerator = authTokenGenerator;

    /** @private */
    Validation.isArrayOfStrings(scopes, 'scopes');
    this.scopes = scopes;

    /** @private {Date|null} */
    this.tokenExpiry = null;
    /** @private {Promise<any>|null} */
    this.tokenPromise = null;
    /** @private {NodeJS.Timeout|null} */
    this.tokenRenewalTimer = null;
  }

  createAuthHeaders() {
    if (!this.token) {
      throw new Error(
        'Token does not exist, make sure to call async method hasToken() beforehand',
      );
    }
    return super.createAuthHeaders();
  }

  /**
   * @private
   * @return {Promise<string>}
   */
  async getToken() {
    if (this.tokenPromise) {
      return this.tokenPromise;
    }

    clearTimeout(this.tokenRenewalTimer);

    this.tokenPromise = this.tokenGenerator
      .generate(this.scopes)
      .then((tokenResponse) => {
        this.token = tokenResponse.getAccessToken();

        const expiresInMs = tokenResponse.getExpiresIn() * 1000;
        this.tokenExpiry = new Date(Date.now() + expiresInMs);
        this.tokenPromise = null;
        const scheduledRenewalInMs = expiresInMs - 5 * ONE_MINUTE;
        // New token are expected to expire after 45min, so it should always be 40min... yet, adding guard in case of
        if (scheduledRenewalInMs > ONE_MINUTE / 3) {
          this.tokenRenewalTimer = setTimeout(() => {
            this.getToken();
          }, scheduledRenewalInMs);
          this.tokenRenewalTimer.unref();
        }
        return this.token;
      })
      .catch((err) => {
        console.error(err);
        this.tokenPromise = null;
        return null;
      });

    return this.tokenPromise;
  }

  async hasToken() {
    if (
      this.tokenExpiry &&
      Date.now() + ONE_MINUTE > this.tokenExpiry.getTime()
    ) {
      return !!(await this.getToken());
    }
    if (!this.token) {
      return !!(await this.getToken());
    }
    return !!this.token;
  }
}

export default OAuthTokenStrategy;
