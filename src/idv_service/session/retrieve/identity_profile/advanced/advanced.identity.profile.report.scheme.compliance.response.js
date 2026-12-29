import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfileSchemeResponse from './advanced.identity.profile.scheme.response.js';

class AdvancedIdentityProfileSchemeComplianceResponse {
  constructor(schemesCompliance) {
    Validation.isPlainObject(schemesCompliance.scheme, 'scheme');
    /** @private {AdvancedIdentityProfileSchemeResponse} */
    this.scheme = new AdvancedIdentityProfileSchemeResponse(
      schemesCompliance.scheme,
    );

    Validation.isBoolean(
      schemesCompliance.requirements_met,
      'requirements_met',
    );
    /** @private {boolean} */
    this.requirementsMet = schemesCompliance.requirements_met;

    Validation.isString(
      schemesCompliance.requirements_not_met_info,
      'requirements_not_met_info',
      true,
    );
    /** @private {string|undefined} */
    this.requirementsNotMetInfo = schemesCompliance.requirements_not_met_info;
  }

  /**
   * @returns {AdvancedIdentityProfileSchemeResponse}
   */
  getScheme() {
    return this.scheme;
  }

  /**
   * @returns {boolean}
   */
  getRequirementsMet() {
    return this.requirementsMet;
  }

  /**
   *
   * @returns {string|undefined}
   */
  getRequirementsNotMetInfo() {
    return this.requirementsNotMetInfo;
  }
}

export default AdvancedIdentityProfileSchemeComplianceResponse;
