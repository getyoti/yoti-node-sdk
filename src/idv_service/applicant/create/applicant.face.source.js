import Validation from '../../../yoti_common/validation.js';

class ApplicantFaceSource {
  /**
   * @param {string} sessionId
   * @param {string} mediaId
   */
  constructor(sessionId, mediaId) {
    Validation.isString(sessionId, 'sessionId');
    /** @private */
    this.sessionId = sessionId;
    Validation.isString(mediaId, 'mediaId');
    /** @private */
    this.mediaId = mediaId;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      session_id: this.sessionId,
      media_id: this.mediaId,
    };
  }
}

export default ApplicantFaceSource;
