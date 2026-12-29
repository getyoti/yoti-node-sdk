import Validation from '../../../../../../yoti_common/validation.js';
import RequiredResourceResponse from '../required.resource.response.js';

class RequiredLivenessResourceResponse extends RequiredResourceResponse {
  /**
   * @param {object} requiredResource
   */
  constructor(requiredResource) {
    super(requiredResource);

    Validation.isString(requiredResource.liveness_type, 'liveness_type');
    /** @private */
    this.livenessType = requiredResource.liveness_type;
  }

  /**
   * @return {string | null}
   */
  getLivenessType() {
    return this.livenessType;
  }
}

export default RequiredLivenessResourceResponse;
