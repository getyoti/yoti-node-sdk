import Validation from '../../../../yoti_common/validation.js';

/**
 *
 * @class CreateFaceCaptureResourcePayload
 */
class CreateFaceCaptureResourcePayload {
  /**
   * @param {string} requirementId
   */
  constructor(requirementId) {
    Validation.isString(requirementId, 'requirement_id');
    /** @private */
    this.requirementId = requirementId;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      requirement_id: this.requirementId,
    };
  }
}

export default CreateFaceCaptureResourcePayload;
