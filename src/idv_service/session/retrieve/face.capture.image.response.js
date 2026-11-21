import Validation from '../../../yoti_common/validation.js';
import MediaResponse from './media.response.js';

class FaceCaptureImageResponse {
  constructor(image) {
    if (image.media) {
      Validation.isPlainObject(image.media, 'media');
      /** @private */
      this.media = new MediaResponse(image.media);
    }
  }

  /**
   * @return MediaResponse
   */
  getMedia() {
    return this.media;
  }
}

export default FaceCaptureImageResponse;
