import Validation from '../../../yoti_common/validation.js';
import MediaResponse from './media.response.js';

class ShareCodeLookupProfileResponse {
  constructor(lookupProfile) {
    if (lookupProfile.media) {
      Validation.isPlainObject(lookupProfile.media, 'media');
      /** @private */
      this.media = new MediaResponse(lookupProfile.media);
    }
  }

  /**
   * @return MediaResponse
   */
  getMedia() {
    return this.media;
  }
}

export default ShareCodeLookupProfileResponse;
