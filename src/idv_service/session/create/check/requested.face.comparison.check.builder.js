import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedFaceComparisonCheck from './requested.face.comparison.check.js';
import RequestedFaceComparisonConfig from './requested.face.comparison.config.js';

/**
 * Builder to assist creation of {@link RequestedFaceComparisonCheck}.
 *
 * @class RequestedFaceComparisonCheckBuilder
 */
class RequestedFaceComparisonCheckBuilder {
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
   * Build a {@link RequestedFaceComparisonCheck} using the values supplied to the builder
   *
   * @returns {RequestedFaceComparisonCheck}
   */
  build() {
    Validation.notNullOrEmpty(this.manualCheck, 'manualCheck');

    const config = new RequestedFaceComparisonConfig(this.manualCheck);
    return new RequestedFaceComparisonCheck(config);
  }
}

export default RequestedFaceComparisonCheckBuilder;
