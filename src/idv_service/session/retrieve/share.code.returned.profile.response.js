import Validation from '../../../yoti_common/validation.js';
import MediaResponse from './media.response.js';

class ShareCodeReturnedProfileResponse {
  constructor(returnedProfile) {
    if (returnedProfile.media) {
      Validation.isPlainObject(returnedProfile.media, 'media');
      /** @private */
      this.media = new MediaResponse(returnedProfile.media);
    }
  }

  /**
   * @return MediaResponse
   */
  getMedia() {
    return this.media;
  }
}

export default ShareCodeReturnedProfileResponse;
