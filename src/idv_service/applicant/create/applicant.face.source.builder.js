import Validation from '../../../yoti_common/validation.js';
import ApplicantFaceSource from './applicant.face.source.js';

/**
 * Builder to assist the creation of {@link ApplicantFaceSource}.
 *
 * @class ApplicantFaceSourceBuilder
 */
class ApplicantFaceSourceBuilder {
  /**
   * Sets the session id
   *
   * @param {number} sessionId
   *
   * @returns {this}
   */
  withSessionId(sessionId) {
    Validation.isString(sessionId, 'sessionId');
    this.sessionId = sessionId;
    return this;
  }

  /**
   * Sets the media id
   *
   * @param {number} mediaId
   *
   * @returns {this}
   */
  withMediaId(mediaId) {
    Validation.isString(mediaId, 'mediaId');
    this.mediaId = mediaId;
    return this;
  }

  /**
   * Builds the {@link ApplicantFaceSource} based on the values supplied to the builder
   *
   * @returns {ApplicantFaceSource}
   */
  build() {
    return new ApplicantFaceSource(this.sessionId, this.mediaId);
  }
}

export default ApplicantFaceSourceBuilder;
