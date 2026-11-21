import Validation from '../../../yoti_common/validation.js';
import MediaResponse from './media.response.js';

class ShareCodeFileResponse {
  constructor(file) {
    if (file.media) {
      Validation.isPlainObject(file.media, 'media');
      /** @private */
      this.media = new MediaResponse(file.media);
    }
  }

  /**
   * @return MediaResponse
   */
  getMedia() {
    return this.media;
  }
}

export default ShareCodeFileResponse;
