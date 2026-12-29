import Validation from '../../../../yoti_common/validation.js';
import MediaResponse from '../media.response.js';
import IdentityProfileReportSchemesComplianceResponse from './identity.profile.report.schemes.compliance.response.js';

class IdentityProfileReportResponse {
  constructor(report) {
    Validation.isString(report.trust_framework, 'trust_framework');
    /** @private {string} */
    this.trustFramework = report.trust_framework;

    Validation.isArray(report.schemes_compliance, 'schemes_compliance');
    /** @private {IdentityProfileReportSchemesComplianceResponse[]} */
    this.schemesCompliance = report.schemes_compliance.map(
      (schemeCompliance) =>
        new IdentityProfileReportSchemesComplianceResponse(schemeCompliance),
    );

    Validation.isPlainObject(report.media, 'media');
    /** @private {MediaResponse} */
    this.media = new MediaResponse(report.media);
  }

  /**
   * @returns {string}
   */
  getTrustFramework() {
    return this.trustFramework;
  }

  /**
   * @returns {IdentityProfileReportSchemesComplianceResponse[]}
   */
  getSchemesCompliance() {
    return this.schemesCompliance;
  }

  /**
   * @returns {MediaResponse}
   */
  getMedia() {
    return this.media;
  }
}

export default IdentityProfileReportResponse;
