import Validation from '../../../../../yoti_common/validation.js';
import MediaResponse from '../../media.response.js';
import AdvancedIdentityProfileTrustFrameworkResponse from './advanced.identity.profile.trust.framework.response.js';

class AdvancedIdentityProfileReportResponse {
  constructor(report) {
    Validation.isArray(report.compliance, 'compliance');
    /** @private {AdvancedIdentityProfileTrustFrameworkResponse[]} */
    this.compliance = report.compliance.map(
      (compliance) =>
        new AdvancedIdentityProfileTrustFrameworkResponse(compliance),
    );

    Validation.isPlainObject(report.media, 'media');
    /** @private {MediaResponse} */
    this.media = new MediaResponse(report.media);
  }

  /**
   * @returns {AdvancedIdentityProfileTrustFrameworkResponse[]}
   */
  getCompliance() {
    return this.compliance;
  }

  /**
   * @returns {MediaResponse}
   */
  getMedia() {
    return this.media;
  }
}

export default AdvancedIdentityProfileReportResponse;
