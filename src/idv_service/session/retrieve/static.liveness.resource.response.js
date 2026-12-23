import Validation from '../../../yoti_common/validation.js';
import LivenessResourceResponse from './liveness.resource.response.js';
import MediaResponse from './media.response.js';

class StaticLivenessResourceResponse extends LivenessResourceResponse {
  constructor(resource) {
    super(resource);

    Validation.isString(resource.capture_type, 'capture_type', true);
    /** @private */
    this.captureType = resource.capture_type;

    const { image } = resource;

    if (image) {
      const { media } = image;

      Validation.isPlainObject(media, 'media');

      /** @private */
      this.image = new MediaResponse(media);
    }
  }

  /**
   * @returns {string}
   */
  getCaptureType() {
    return this.captureType;
  }

  /**
   * @returns {MediaResponse}
   */
  getImage() {
    return this.image;
  }
}

export default StaticLivenessResourceResponse;
