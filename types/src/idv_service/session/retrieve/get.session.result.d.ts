export default GetSessionResult;
declare class GetSessionResult {
    constructor(response: any);
    /** @private */
    private rawResponse;
    /** @private */
    private clientSessionTokenTtl;
    /** @private */
    private sessionId;
    /** @private */
    private userTrackingId;
    /** @private */
    private state;
    /** @private */
    private clientSessionToken;
    /** @private */
    private checks;
    /** @private */
    private resources;
    /** @private */
    private biometricConsent;
    /** @private */
    private identityProfile;
    /** @private */
    private advancedIdentityProfile;
    /** @private */
    private digitalIdShares;
    /** @private */
    private organisationName;
    /** @private */
    private companyProfile;
    /**
     * @returns {object}
     */
    getRawResponse(): object;
    /**
     * @returns {string}
     */
    getSessionId(): string;
    /**
     * @returns {number}
     */
    getClientSessionTokenTtl(): number;
    /**
     * @returns {string}
     */
    getState(): string;
    /**
     * @returns {string}
     */
    getClientSessionToken(): string;
    /**
     * @returns {CheckResponse[]}
     */
    getChecks(): CheckResponse[];
    /**
     * @returns {AuthenticityCheckResponse[]}
     */
    getAuthenticityChecks(): AuthenticityCheckResponse[];
    /**
     * @returns {FaceMatchCheckResponse[]}
     */
    getFaceMatchChecks(): FaceMatchCheckResponse[];
    /**
     * @returns {TextDataCheckResponse[]}
     */
    getIdDocumentTextDataChecks(): TextDataCheckResponse[];
    /**
     * @deprecated replaced by getIdDocumentTextDataChecks()
     *
     * @returns {TextDataCheckResponse[]}
     */
    getTextDataChecks(): TextDataCheckResponse[];
    /**
     * @returns {SupplementaryDocumentTextDataCheckResponse[]}
     */
    getSupplementaryDocumentTextDataChecks(): SupplementaryDocumentTextDataCheckResponse[];
    /**
     * @returns {LivenessCheckResponse[]}
     */
    getLivenessChecks(): LivenessCheckResponse[];
    /**
     * @returns {IdDocumentComparisonCheckResponse[]}
     */
    getIdDocumentComparisonChecks(): IdDocumentComparisonCheckResponse[];
    /**
     * @returns {ThirdPartyIdentityCheckResponse[]}
     */
    getThirdPartyIdentityChecks(): ThirdPartyIdentityCheckResponse[];
    /**
     * @returns {WatchlistScreeningCheckResponse[]}
     */
    getWatchlistScreeningChecks(): WatchlistScreeningCheckResponse[];
    /**
     * @returns {WatchlistAdvancedCaCheckResponse[]}
     */
    getWatchlistAdvancedCaChecks(): WatchlistAdvancedCaCheckResponse[];
    /**
     * @returns {ThirdPartyIdentityFraud1CheckResponse[]}
     */
    getThirdPartyIdentityFraud1Checks(): ThirdPartyIdentityFraud1CheckResponse[];
    /**
     * @returns {FaceComparisonCheckResponse[]}
     */
    getFaceComparisonChecks(): FaceComparisonCheckResponse[];
    /**
     * @returns {FamiliarFaceSearchCheckResponse[]}
     */
    getFamiliarFaceSearchChecks(): FamiliarFaceSearchCheckResponse[];
    /**
     * @returns {ResourceContainer}
     */
    getResources(): ResourceContainer;
    /**
     * @returns {string}
     */
    getUserTrackingId(): string;
    /**
     * @returns {YotiDate}
     */
    getBiometricConsentTimestamp(): YotiDate;
    /**
     * @returns {IdentityProfileResponse}
     */
    getIdentityProfile(): IdentityProfileResponse;
    /**
     * @returns {AdvancedIdentityProfileResponse}
     */
    getAdvancedIdentityProfile(): AdvancedIdentityProfileResponse;
    /**
     * @returns {DigitalIdShareResponse[]}
     */
    getDigitalIdShares(): DigitalIdShareResponse[];
    /**
     * @param checkId {string}
     * @returns {ResourceContainer}
     */
    getResourcesForCheck(checkId: string): ResourceContainer;
    /**
     * @returns {string|undefined}
     */
    getOrganisationName(): string | undefined;
    /**
     * @returns {CompanyProfileResponse|undefined}
     */
    getCompanyProfile(): CompanyProfileResponse | undefined;
}
import CheckResponse from './check.response.js';
import AuthenticityCheckResponse from './authenticity.check.response.js';
import FaceMatchCheckResponse from './face.match.check.response.js';
import TextDataCheckResponse from './text.data.check.response.js';
import SupplementaryDocumentTextDataCheckResponse from './supplementary.document.text.data.check.response.js';
import LivenessCheckResponse from './liveness.check.response.js';
import IdDocumentComparisonCheckResponse from './id.document.comparison.check.response.js';
import ThirdPartyIdentityCheckResponse from './third.party.identity.check.response.js';
import WatchlistScreeningCheckResponse from './watchlist.screening.check.response.js';
import WatchlistAdvancedCaCheckResponse from './watchlist.advanced.ca.check.response.js';
import ThirdPartyIdentityFraud1CheckResponse from './third.party.identity.fraud.1.check.response.js';
import FaceComparisonCheckResponse from './face.comparison.check.response.js';
import FamiliarFaceSearchCheckResponse from './familiar.face.search.check.response.js';
import ResourceContainer from './resource.container.js';
import YotiDate from '../../../data_type/date.js';
import IdentityProfileResponse from './identity_profile/identity.profile.response.js';
import AdvancedIdentityProfileResponse from './identity_profile/advanced/advanced.identity.profile.response.js';
import DigitalIdShareResponse from './digital.id.share.response.js';
import CompanyProfileResponse from './company.profile.response.js';
