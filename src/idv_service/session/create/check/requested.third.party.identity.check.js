import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedThirdPartyIdentityConfig from './requested.third.party.identity.config.js';

/**
 * @class RequestedThirdPartyIdentityCheck
 */
class RequestedThirdPartyIdentityCheck extends RequestedCheck {
  /**
   * @param {RequestedThirdPartyIdentityConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedThirdPartyIdentityConfig, 'config');
    super(IDVConstants.THIRD_PARTY_IDENTITY, config);
  }
}

export default RequestedThirdPartyIdentityCheck;
