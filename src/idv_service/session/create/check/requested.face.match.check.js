import Validation from '../../../../yoti_common/validation.js';
import IDVConstants from '../../../idv.constants.js';
import RequestedCheck from './requested.check.js';
import RequestedFaceMatchCheckConfig from './requested.face.match.config.js';

/**
 * Requests creation of a FaceMatchCheck
 *
 * @class RequestedFaceMatchCheck
 */
class RequestedFaceMatchCheck extends RequestedCheck {
  /**
   * @param {RequestedFaceMatchCheckConfig} config
   */
  constructor(config) {
    Validation.instanceOf(config, RequestedFaceMatchCheckConfig, 'config');
    super(IDVConstants.ID_DOCUMENT_FACE_MATCH, config);
  }
}

export default RequestedFaceMatchCheck;
