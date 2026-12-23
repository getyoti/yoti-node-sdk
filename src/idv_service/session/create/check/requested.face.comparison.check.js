import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedFaceComparisonCheckConfig from './requested.face.comparison.config.js';

/**
 * Requests creation of a FaceComparisonCheck
 *
 * @class RequestedFaceComparisonCheck
 */
class RequestedFaceComparisonCheck extends RequestedCheck {
  /**
   * @param {RequestedFaceComparisonCheckConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedFaceComparisonCheckConfig, 'config');
    super(IDVConstants.FACE_COMPARISON, config);
  }
}

export default RequestedFaceComparisonCheck;
