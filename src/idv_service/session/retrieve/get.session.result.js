import YotiDate from '../../../data_type/date.js';
import Validation from '../../../yoti_common/validation.js';
import IDVConstants from '../../idv.constants.js';
import AuthenticityCheckResponse from './authenticity.check.response.js';
import CheckResponse from './check.response.js';
import CompanyProfileResponse from './company.profile.response.js';
import DigitalIdShareResponse from './digital.id.share.response.js';
import FaceComparisonCheckResponse from './face.comparison.check.response.js';
import FaceMatchCheckResponse from './face.match.check.response.js';
import FamiliarFaceSearchCheckResponse from './familiar.face.search.check.response.js';
import IdDocumentComparisonCheckResponse from './id.document.comparison.check.response.js';
import AdvancedIdentityProfileResponse from './identity_profile/advanced/advanced.identity.profile.response.js';
import IdentityProfileResponse from './identity_profile/identity.profile.response.js';
import LivenessCheckResponse from './liveness.check.response.js';
import ResourceContainer from './resource.container.js';
import SupplementaryDocumentTextDataCheckResponse from './supplementary.document.text.data.check.response.js';
import TextDataCheckResponse from './text.data.check.response.js';
import ThirdPartyIdentityCheckResponse from './third.party.identity.check.response.js';
import ThirdPartyIdentityFraud1CheckResponse from './third.party.identity.fraud.1.check.response.js';
import WatchlistAdvancedCaCheckResponse from './watchlist.advanced.ca.check.response.js';
import WatchlistScreeningCheckResponse from './watchlist.screening.check.response.js';

class GetSessionResult {
  constructor(response) {
    /** @private */
    this.rawResponse = response;

    Validation.isInteger(
      response.client_session_token_ttl,
      'client_session_token_ttl',
      true,
    );
    /** @private */
    this.clientSessionTokenTtl = response.client_session_token_ttl;

    Validation.isString(response.session_id, 'session_id', true);
    /** @private */
    this.sessionId = response.session_id;

    Validation.isString(response.user_tracking_id, 'user_tracking_id', true);
    /** @private */
    this.userTrackingId = response.user_tracking_id;

    Validation.isString(response.state, 'state', true);
    /** @private */
    this.state = response.state;

    Validation.isString(
      response.client_session_token,
      'client_session_token',
      true,
    );
    /** @private */
    this.clientSessionToken = response.client_session_token;

    if (response.checks) {
      Validation.isArray(response.checks, 'checks');
      /** @private */
      this.checks = response.checks.map((check) => {
        switch (check.type) {
          case IDVConstants.ID_DOCUMENT_AUTHENTICITY:
            return new AuthenticityCheckResponse(check);
          case IDVConstants.ID_DOCUMENT_COMPARISON:
            return new IdDocumentComparisonCheckResponse(check);
          case IDVConstants.THIRD_PARTY_IDENTITY:
            return new ThirdPartyIdentityCheckResponse(check);
          case IDVConstants.WATCHLIST_SCREENING:
            return new WatchlistScreeningCheckResponse(check);
          case IDVConstants.WATCHLIST_ADVANCED_CA:
            return new WatchlistAdvancedCaCheckResponse(check);
          case IDVConstants.ID_DOCUMENT_FACE_MATCH:
            return new FaceMatchCheckResponse(check);
          case IDVConstants.ID_DOCUMENT_TEXT_DATA_CHECK:
            return new TextDataCheckResponse(check);
          case IDVConstants.SUPPLEMENTARY_DOCUMENT_TEXT_DATA_CHECK:
            return new SupplementaryDocumentTextDataCheckResponse(check);
          case IDVConstants.LIVENESS:
            return new LivenessCheckResponse(check);
          case IDVConstants.THIRD_PARTY_IDENTITY_FRAUD_1:
            return new ThirdPartyIdentityFraud1CheckResponse(check);
          case IDVConstants.FACE_COMPARISON:
            return new FaceComparisonCheckResponse(check);
          case IDVConstants.FAMILIAR_FACE_SEARCH:
            return new FamiliarFaceSearchCheckResponse(check);
          default:
            return new CheckResponse(check);
        }
      });
    } else {
      /** @private */
      this.checks = [];
    }

    if (response.resources) {
      Validation.instanceOf(response.resources, Object, 'resources');
      /** @private */
      this.resources = new ResourceContainer(response.resources);
    }

    if (response.biometric_consent) {
      /** @private */
      this.biometricConsent = YotiDate.fromDateString(
        response.biometric_consent,
      );
    }

    if (response.identity_profile) {
      Validation.isPlainObject(response.identity_profile, 'identity_profile');
      /** @private */
      this.identityProfile = new IdentityProfileResponse(
        response.identity_profile,
      );
    }

    if (response.advanced_identity_profile) {
      Validation.isPlainObject(
        response.advanced_identity_profile,
        'advanced_identity_profile',
      );
      /** @private */
      this.advancedIdentityProfile = new AdvancedIdentityProfileResponse(
        response.advanced_identity_profile,
      );
    }

    if (response.digital_id_shares) {
      Validation.isArray(response.digital_id_shares, 'digital_id_shares');
      /** @private */
      this.digitalIdShares = response.digital_id_shares.map(
        (didShareResponseData) =>
          new DigitalIdShareResponse(didShareResponseData),
      );
    }

    if (response.organisation_name) {
      Validation.isString(response.organisation_name, 'organisation_name');
      /** @private */
      this.organisationName = response.organisation_name;
    }

    if (response.company_profile) {
      Validation.isPlainObject(response.company_profile, 'company_profile');
      /** @private */
      this.companyProfile = new CompanyProfileResponse(
        response.company_profile,
      );
    }
  }

  /**
   * @returns {object}
   */
  getRawResponse() {
    return this.rawResponse;
  }

  /**
   * @returns {string}
   */
  getSessionId() {
    return this.sessionId;
  }

  /**
   * @returns {number}
   */
  getClientSessionTokenTtl() {
    return this.clientSessionTokenTtl;
  }

  /**
   * @returns {string}
   */
  getState() {
    return this.state;
  }

  /**
   * @returns {string}
   */
  getClientSessionToken() {
    return this.clientSessionToken;
  }

  /**
   * @returns {CheckResponse[]}
   */
  getChecks() {
    return this.checks;
  }

  /**
   * @returns {AuthenticityCheckResponse[]}
   */
  getAuthenticityChecks() {
    return this.getChecks().filter(
      (check) => check instanceof AuthenticityCheckResponse,
    );
  }

  /**
   * @returns {FaceMatchCheckResponse[]}
   */
  getFaceMatchChecks() {
    return this.getChecks().filter(
      (check) => check instanceof FaceMatchCheckResponse,
    );
  }

  /**
   * @returns {TextDataCheckResponse[]}
   */
  getIdDocumentTextDataChecks() {
    return this.getChecks().filter(
      (check) => check instanceof TextDataCheckResponse,
    );
  }

  /**
   * @deprecated replaced by getIdDocumentTextDataChecks()
   *
   * @returns {TextDataCheckResponse[]}
   */
  getTextDataChecks() {
    return this.getIdDocumentTextDataChecks();
  }

  /**
   * @returns {SupplementaryDocumentTextDataCheckResponse[]}
   */
  getSupplementaryDocumentTextDataChecks() {
    return this.getChecks().filter(
      (check) => check instanceof SupplementaryDocumentTextDataCheckResponse,
    );
  }

  /**
   * @returns {LivenessCheckResponse[]}
   */
  getLivenessChecks() {
    return this.getChecks().filter(
      (check) => check instanceof LivenessCheckResponse,
    );
  }

  /**
   * @returns {IdDocumentComparisonCheckResponse[]}
   */
  getIdDocumentComparisonChecks() {
    return this.getChecks().filter(
      (check) => check instanceof IdDocumentComparisonCheckResponse,
    );
  }

  /**
   * @returns {ThirdPartyIdentityCheckResponse[]}
   */
  getThirdPartyIdentityChecks() {
    return /** @type ThirdPartyIdentityCheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof ThirdPartyIdentityCheckResponse,
      )
    );
  }

  /**
   * @returns {WatchlistScreeningCheckResponse[]}
   */
  getWatchlistScreeningChecks() {
    return /** @type WatchlistScreeningCheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof WatchlistScreeningCheckResponse,
      )
    );
  }

  /**
   * @returns {WatchlistAdvancedCaCheckResponse[]}
   */
  getWatchlistAdvancedCaChecks() {
    return /** @type WatchlistAdvancedCaCheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof WatchlistAdvancedCaCheckResponse,
      )
    );
  }

  /**
   * @returns {ThirdPartyIdentityFraud1CheckResponse[]}
   */
  getThirdPartyIdentityFraud1Checks() {
    return /** @type ThirdPartyIdentityFraud1CheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof ThirdPartyIdentityFraud1CheckResponse,
      )
    );
  }

  /**
   * @returns {FaceComparisonCheckResponse[]}
   */
  getFaceComparisonChecks() {
    return /** @type FaceComparisonCheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof FaceComparisonCheckResponse,
      )
    );
  }

  /**
   * @returns {FamiliarFaceSearchCheckResponse[]}
   */
  getFamiliarFaceSearchChecks() {
    return /** @type FamiliarFaceSearchCheckResponse[] */ (
      this.getChecks().filter(
        (check) => check instanceof FamiliarFaceSearchCheckResponse,
      )
    );
  }

  /**
   * @returns {ResourceContainer}
   */
  getResources() {
    return this.resources;
  }

  /**
   * @returns {string}
   */
  getUserTrackingId() {
    return this.userTrackingId;
  }

  /**
   * @returns {YotiDate}
   */
  getBiometricConsentTimestamp() {
    return this.biometricConsent;
  }

  /**
   * @returns {IdentityProfileResponse}
   */
  getIdentityProfile() {
    return this.identityProfile;
  }

  /**
   * @returns {AdvancedIdentityProfileResponse}
   */
  getAdvancedIdentityProfile() {
    return this.advancedIdentityProfile;
  }

  /**
   * @returns {DigitalIdShareResponse[]}
   */
  getDigitalIdShares() {
    return this.digitalIdShares || [];
  }

  /**
   * @param checkId {string}
   * @returns {ResourceContainer}
   */
  getResourcesForCheck(checkId) {
    const checkResponse = this.checks.find(
      (check) => check.getId() === checkId,
    );
    if (!checkResponse) {
      throw new Error(`Check not found (${checkId})`);
    }
    if (!this.resources) {
      throw new Error('No resources available');
    }

    return this.resources.filterForCheck(checkResponse);
  }

  /**
   * @returns {string|undefined}
   */
  getOrganisationName() {
    return this.organisationName;
  }

  /**
   * @returns {CompanyProfileResponse|undefined}
   */
  getCompanyProfile() {
    return this.companyProfile;
  }
}

export default GetSessionResult;
