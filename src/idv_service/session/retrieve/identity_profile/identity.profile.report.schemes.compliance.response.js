import Validation from '../../../../yoti_common/validation.js';
import IdentityProfileSchemeResponse from './identity.profile.scheme.response.js';

class IdentityProfileReportSchemesComplianceResponse {
  constructor(schemesCompliance) {
    Validation.isPlainObject(schemesCompliance.scheme, 'scheme');
    /** @private {IdentityProfileSchemeResponse} */
    this.scheme = new IdentityProfileSchemeResponse(schemesCompliance.scheme);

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
   * @returns {IdentityProfileSchemeResponse}
   */
  getScheme() {
    return this.scheme;
  }

  /**
   * @returns {boolean}
   */
  isRequirementsMet() {
    return this.requirementsMet;
  }

  /**
   * @returns {string|undefined}
   */
  getRequirementsNotMetInfo() {
    return this.requirementsNotMetInfo;
  }
}

export default IdentityProfileReportSchemesComplianceResponse;
