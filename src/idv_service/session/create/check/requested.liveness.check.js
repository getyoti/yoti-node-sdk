import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedLivenessConfig from './requested.liveness.config.js';

/**
 * Requests creation of a LivenessCheck
 *
 * @class RequestedLivenessCheck
 */
class RequestedLivenessCheck extends RequestedCheck {
  /**
   * @param {RequestedLivenessConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedLivenessConfig, 'config');
    super(IDVConstants.LIVENESS, config);
  }
}

export default RequestedLivenessCheck;
