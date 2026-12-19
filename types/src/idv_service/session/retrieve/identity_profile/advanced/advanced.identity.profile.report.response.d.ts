export default AdvancedIdentityProfileReportResponse;
declare class AdvancedIdentityProfileReportResponse {
    constructor(report: any);
    /** @private {AdvancedIdentityProfileTrustFrameworkResponse[]} */
    private compliance;
    /** @private {MediaResponse} */
    private media;
    /**
     * @returns {AdvancedIdentityProfileTrustFrameworkResponse[]}
     */
    getCompliance(): AdvancedIdentityProfileTrustFrameworkResponse[];
    /**
     * @returns {MediaResponse}
     */
    getMedia(): MediaResponse;
}
import AdvancedIdentityProfileTrustFrameworkResponse from './advanced.identity.profile.trust.framework.response.js';
import MediaResponse from '../../media.response.js';
