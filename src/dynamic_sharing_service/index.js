import * as config from '../../config/index.js';
import { SignedRequestStrategy } from '../auth/index.js';
import Payload from '../request/payload.js';
import RequestBuilder from '../request/request.builder.js';
import Validation from '../yoti_common/validation.js';
import DynamicScenario from './dynamic.scenario.js';
import ShareUrlResult from './share.url.result.js';

export { default as DynamicScenarioBuilder } from './dynamic.scenario.builder.js';
export { default as ExtensionBuilder } from './extension/extension.builder.js';
export { default as LocationConstraintExtensionBuilder } from './extension/location.constraint.extension.builder.js';
export { default as ThirdPartyAttributeExtensionBuilder } from './extension/third.party.attribute.extension.builder.js';
export { default as TransactionalFlowExtensionBuilder } from './extension/transactional.flow.extension.builder.js';
export { default as ConstraintsBuilder } from './policy/constraints.builder.js';
export { default as DynamicPolicyBuilder } from './policy/dynamic.policy.builder.js';
export { default as SourceConstraintBuilder } from './policy/source.constraint.builder.js';
export { default as WantedAnchorBuilder } from './policy/wanted.anchor.builder.js';
export { default as WantedAttributeBuilder } from './policy/wanted.attribute.builder.js';

const DEFAULT_API_URL = config.yoti.connectApi;

/**
 * Service Class to handle interactions with the dynamic share API
 *
 * @class DynamicShareService
 */

export default class DynamicShareService {
  /**
   * @param {string} sdkId
   * @param {string|Buffer} pem
   * @param {{apiUrl?: string}} options
   */
  constructor(sdkId, pem, { apiUrl = DEFAULT_API_URL } = {}) {
    Validation.isString(sdkId, 'sdkId');
    Validation.notNullOrEmpty(pem, 'pem');

    /** @private */
    this.sdkId = sdkId;
    /** @private */
    this.pem = pem;
    /** @private */
    this.apiUrl = apiUrl;
    /** @private */
    this.authStrategy = new SignedRequestStrategy(this.pem);
  }

  createShareUrl(dynamicScenario) {
    Validation.instanceOf(dynamicScenario, DynamicScenario, 'dynamicScenario');

    const payload = new Payload(dynamicScenario);

    const request = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withAuthStrategy(this.authStrategy)
      .withEndpoint(`/qrcodes/apps/${this.sdkId}`)
      .withQueryParam('appId', this.sdkId)
      .withMethod('POST')
      .withPayload(payload)
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            const parsedResponse = response.getParsedResponse();
            return resolve(new ShareUrlResult(parsedResponse));
          } catch (err) {
            console.log(`Error getting response data: ${err}`);
            return reject(err);
          }
        })
        .catch((err) => {
          console.log(`Error retrieving requested data: ${err}`);
          return reject(err);
        });
    });
  }
}

/**
 * Requests a share URL for provided Dynamic Scenario.
 *
 * @param {DynamicScenario} dynamicScenario
 * @param {string} pem
 * @param {string} sdkId
 *
 * @returns {Promise} containing a ShareUrlResult
 */
export const createShareUrl = (dynamicScenario, pem, sdkId) => {
  const dynamicShareService = new DynamicShareService(sdkId, pem);
  return dynamicShareService.createShareUrl(dynamicScenario);
};
