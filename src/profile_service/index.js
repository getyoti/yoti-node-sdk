import * as config from '../../config/index.js';
import { SignedRequestStrategy } from '../auth/index.js';
import RequestBuilder from '../request/request.builder.js';
import {
  decryptApplicationProfile,
  decryptUserProfile,
  getAuthKeyFromPem,
  parseExtraData,
} from '../yoti_common/index.js';
import Validation from '../yoti_common/validation.js';
import ActivityDetails from './activity.details.js';

const DEFAULT_API_URL = config.yoti.connectApi;

/**
 * Service Class to handle interactions with the profile API
 *
 * @class ProfileService
 */
class ProfileService {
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

  getReceipt(token) {
    const request = new RequestBuilder()
      .withBaseUrl(this.apiUrl)
      .withAuthStrategy(this.authStrategy)
      .withEndpoint(`/profile/${token}`)
      .withQueryParam('appId', this.sdkId)
      .withMethod('GET')
      .withHeader('X-Yoti-Auth-Key', getAuthKeyFromPem(this.pem.toString()))
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            const receipt = response.getReceipt();
            const parsedResponse = response.getParsedResponse();
            const userProfile = decryptUserProfile(
              receipt,
              this.pem.toString(),
            );

            const applicationProfile = decryptApplicationProfile(
              receipt,
              this.pem.toString(),
            );
            const extraData = parseExtraData(receipt, this.pem.toString());
            return resolve(
              new ActivityDetails(
                parsedResponse,
                userProfile,
                applicationProfile,
                extraData,
              ),
            );
          } catch (err) {
            console.log(`Error getting response data: ${err.message}`);
            return reject(err);
          }
        })
        .catch((err) => {
          console.log(`Error retrieving request data : ${err.message}`);
          return reject(err);
        });
    });
  }
}

export function getReceipt(token, pem, sdkId) {
  const profileService = new ProfileService(sdkId, pem);
  return profileService.getReceipt(token);
}

export default ProfileService;
