import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedFaceMatchCheck from './requested.face.match.check.js';
import RequestedFaceMatchConfig from './requested.face.match.config.js';

/**
 * Builder to assist creation of {@link RequestedFaceMatchCheck}.
 *
 * @class RequestedFaceMatchCheckBuilder
 */
class RequestedFaceMatchCheckBuilder {
  /**
   * Requires that a manual follow-up check is always performed
   *
   * @returns {this}
   */
  withManualCheckAlways() {
    this.manualCheck = IDVConstants.ALWAYS;
    return this;
  }

  /**
   * Requires that a manual follow-up check is performed only on failed Checks,
   * and those with a low level of confidence
   *
   * @returns {this}
   */
  withManualCheckFallback() {
    this.manualCheck = IDVConstants.FALLBACK;
    return this;
  }

  /**
   * Requires that only an automated Check is performed.  No manual follow-up
   * Check will ever be initiated
   *
   * @returns {this}
   */
  withManualCheckNever() {
    this.manualCheck = IDVConstants.NEVER;
    return this;
  }

  /**
   * Build a {@link RequestedFaceMatchCheck} using the values supplied to the builder
   *
   * @returns {RequestedFaceMatchCheck}
   */
  build() {
    Validation.notNullOrEmpty(this.manualCheck, 'manualCheck');

    const config = new RequestedFaceMatchConfig(this.manualCheck);
    return new RequestedFaceMatchCheck(config);
  }
}

export default RequestedFaceMatchCheckBuilder;
