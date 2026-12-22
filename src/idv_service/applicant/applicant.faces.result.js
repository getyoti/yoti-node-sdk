import Validation from '../../yoti_common/validation.js';

/**
 *
 * @class ApplicantFacesResult
 */
class ApplicantFacesResult {
  /**
   * @param {Object} response
   *   The parsed JSON response.
   */
  constructor(response) {
    Validation.isString(response.archetype_face, 'archetype_face', true);
    /** @private */
    this.archetypeFace = response.archetype_face;

    Validation.isArrayOfStrings(response.faces, 'faces');
    /** @private */
    this.faces = response.faces;
  }

  /**
   * @returns {string|undefined}
   */
  getArchetypeFace() {
    return this.archetypeFace;
  }

  /**
   * @returns {string[]}
   */
  getFaces() {
    return this.faces;
  }
}

export default ApplicantFacesResult;
