import Validation from '../../../../yoti_common/validation.js';

class IdentityProfileSchemeResponse {
  constructor(scheme) {
    Validation.isString(scheme.type, 'type');
    /** @private {string} */
    this.type = scheme.type;

    Validation.isString(scheme.objective, 'objective', true);
    /** @private {string} */
    this.objective = scheme.objective;
  }

  /**
   * @returns {string}
   */
  getType() {
    return this.type;
  }

  /**
   * @returns {string|undefined}
   */
  getObjective() {
    return this.objective;
  }
}

export default IdentityProfileSchemeResponse;
