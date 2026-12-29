import Validation from '../../../yoti_common/validation.js';
import FaceCaptureImageResponse from './face.capture.image.response.js';
import ResourceResponse from './resource.response.js';

class FaceCaptureResourceResponse extends ResourceResponse {
  constructor(resource) {
    super(resource);

    if (resource.image) {
      Validation.isPlainObject(resource.image, 'media');
      /** @private */
      this.image = new FaceCaptureImageResponse(resource.image);
    }
  }

  /**
   * @return FaceCaptureImageResponse
   */
  getImage() {
    return this.image;
  }
}

export default FaceCaptureResourceResponse;
