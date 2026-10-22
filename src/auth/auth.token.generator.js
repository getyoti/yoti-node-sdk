import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import superagent from 'superagent';
import { yoti } from '../../config/index.js';
import Validation from '../yoti_common/validation.js';
import CreateAuthenticationTokenResponse from './create.authentication.token.response.js';

/**
 * Generates authentication tokens via OAuth2 client_credentials grant.
 *
 * @class AuthTokenGenerator
 */
class AuthTokenGenerator {
  /**
   * @param {string} sdkId
   * @param {string|Buffer} pem
   * @param {{authUrl?: string}} options
   */
  constructor(sdkId, pem, { authUrl } = {}) {
    Validation.isString(sdkId, 'sdkId');
    Validation.notNullOrEmpty(pem, 'pem');

    /** @private */
    this.sdkId = sdkId;
    /** @private */
    this.pem = pem;
    /** @private */
    this.authUrl = authUrl || yoti.authApi;
  }

  /**
   * Generate an authentication token with the given scopes.
   *
   * @param {string[]} scopes
   *
   * @returns {Promise<CreateAuthenticationTokenResponse>}
   */
  async generate(scopes) {
    if (!Array.isArray(scopes) || scopes.length === 0) {
      throw new Error('At least one scope must be provided');
    }

    const assertion = this.createAssertion();

    try {
      const response = await superagent
        .post(this.authUrl)
        .type('form')
        .send({
          grant_type: 'client_credentials',
          client_assertion_type:
            'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
          client_assertion: assertion,
          scope: scopes.join(' '),
        });

      return new CreateAuthenticationTokenResponse(response.body);
    } catch (e) {
      console.log(`>>>>`, e, `<<<< e`);
      const { status, message, response } = e;
      throw new Error(
        JSON.stringify({ status, message, error: response.error }),
      );
    }
  }

  /**
   * @private
   * @returns {string}
   */
  createAssertion() {
    const now = Math.floor(Date.now() / 1000);

    return jwt.sign(
      {
        iss: `sdk:${this.sdkId}`,
        sub: `sdk:${this.sdkId}`,
        aud: this.authUrl,
        iat: now,
        exp: now + 300,
        jti: randomUUID(),
      },
      this.pem.toString(),
      { algorithm: 'PS384' },
    );
  }
}

export default AuthTokenGenerator;
