import Validation from '../../../yoti_common/validation.js';
import MediaResponse from './media.response.js';

class ShareCodeIdPhotoResponse {
  constructor(idPhoto) {
    if (idPhoto.media) {
      Validation.isPlainObject(idPhoto.media, 'media');
      /** @private */
      this.media = new MediaResponse(idPhoto.media);
    }
  }

  /**
   * @return MediaResponse
   */
  getMedia() {
    return this.media;
  }
}

export default ShareCodeIdPhotoResponse;
