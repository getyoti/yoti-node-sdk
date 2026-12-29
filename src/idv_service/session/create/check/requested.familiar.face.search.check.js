import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedFamiliarFaceSearchConfig from './requested.familiar.face.search.config.js';

/**
 * Requests creation of a FamiliarFaceSearchCheck
 *
 * @class RequestedFamiliarFaceSearchCheck
 */
class RequestedFamiliarFaceSearchCheck extends RequestedCheck {
  /**
   * @param {RequestedFamiliarFaceSearchConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedFamiliarFaceSearchConfig, 'config');
    super(IDVConstants.FAMILIAR_FACE_SEARCH, config);
  }
}

export default RequestedFamiliarFaceSearchCheck;
