import { yoti } from '../../config/index.js';
import Payload from '../request/payload.js';
import RequestBuilder from '../request/request.builder.js';
import Validation from '../yoti_common/validation.js';
import DynamicScenario from './dynamic.scenario.js';
import ShareUrlResult from './share.url.result.js';

const DEFAULT_API_URL = yoti.connectApi;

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
  }

  createShareUrl(dynamicScenario) {
    Validation.instanceOf(dynamicScenario, DynamicScenario, 'dynamicScenario');

    const payload = new Payload(dynamicScenario);

    const requestBuilder = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withPemString(this.pem.toString())
      .withEndpoint(`/qrcodes/apps/${this.sdkId}`)
      .withQueryParam('appId', this.sdkId)
      .withMethod('POST');

    requestBuilder.withPayload(payload);

    const request = requestBuilder.build();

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
