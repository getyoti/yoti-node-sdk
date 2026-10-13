import Validation from '../../../yoti_common/validation.js';
import ApplicantFace from './applicant.face.js';
import ApplicantFaceSource from './applicant.face.source.js';

/**
 * Builder to assist the creation of {@link ApplicantFace}.
 *
 * @class ApplicantFaceBuilder
 */
class ApplicantFaceBuilder {
  /**
   * Sets directly the face from image
   *
   * @param {string} data The base64 encoded image
   *
   * @returns {this}
   */
  withData(data) {
    Validation.isString(data, 'data');
    this.data = data;
    return this;
  }

  /**
   * Sets the source of the face
   *
   * @param {ApplicantFaceSource} source
   *
   * @returns {this}
   */
  withApplicantFaceSource(source) {
    Validation.instanceOf(source, ApplicantFaceSource, 'source');
    this.source = source;
    return this;
  }

  /**
   * Builds the {@link ApplicantFace} based on the values supplied to the builder
   *
   * @returns {ApplicantFace}
   */
  build() {
    return new ApplicantFace(this.data || this.source);
  }
}

export default ApplicantFaceBuilder;
