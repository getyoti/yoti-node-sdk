import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfileSchemeComplianceResponse from './advanced.identity.profile.report.scheme.compliance.response.js';

class AdvancedIdentityProfileTrustFrameworkResponse {
  constructor(trustFrameworkCompliance) {
    Validation.isString(
      trustFrameworkCompliance.trust_framework,
      'trust_framework',
    );
    /** @private {string} */
    this.trustFramework = trustFrameworkCompliance.trust_framework;

    Validation.isArray(
      trustFrameworkCompliance.schemes_compliance,
      'schemes_compliance',
    );
    /** @private {AdvancedIdentityProfileSchemeComplianceResponse[]} */
    this.schemesCompliance = trustFrameworkCompliance.schemes_compliance.map(
      (schemeCompliance) =>
        new AdvancedIdentityProfileSchemeComplianceResponse(schemeCompliance),
    );
  }

  /**
   * @returns {string}
   */
  getTrustFramework() {
    return this.trustFramework;
  }

  /**
   * @returns {AdvancedIdentityProfileSchemeComplianceResponse[]}
   */
  getSchemesCompliance() {
    return this.schemesCompliance;
  }
}

export default AdvancedIdentityProfileTrustFrameworkResponse;
