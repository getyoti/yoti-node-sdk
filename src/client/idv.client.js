import * as config from '../../config/index.js';
import AuthTokenStrategy from '../auth/auth.token.strategy.js';
import { IDVService } from '../idv_service/index.js';

/**
 * Client used for communication with the Yoti IDV service
 *
 * The {@code IDVClient} facilitates requests to the Yoti IDV service
 *
 * @class IDVClient
 */
class IDVClient {
  /**
   * @param {?string} sdkId
   * @param {?(string|Buffer)} pem
   * @param {{apiUrl?: string, authToken?: string}} options
   */
  constructor(sdkId, pem, { apiUrl, authToken } = {}) {
    if (authToken) {
      if (sdkId || pem) {
        throw new Error(
          'Must not supply sdkId or PEM when using an authentication token',
        );
      }
      /** @private */
      this.idvService = new IDVService(null, null, {
        apiUrl: apiUrl || config.yoti.idvApi,
        authStrategy: new AuthTokenStrategy(authToken),
      });
    } else {
      /** @private */
      this.idvService = new IDVService(sdkId, pem, {
        apiUrl: apiUrl || config.yoti.idvApi,
      });
    }
  }

  /**
   * Creates a IDV session using the supplied session specification
   *
   * @typedef {import('../idv_service/session/create/session.specification.js').default} SessionSpecification
   *
   * @param {SessionSpecification} sessionSpecification
   *
   * @typedef {import('../idv_service/session/create/create.session.result.js').default} CreateSessionResult
   *
   * @returns {Promise<CreateSessionResult>}
   */
  createSession(sessionSpecification) {
    return this.idvService.createSession(sessionSpecification);
  }

  /**
   * Retrieves the state of a previously created Yoti IDV session
   *
   * @param {string} sessionId
   *
   * @typedef {import('../idv_service/session/retrieve/get.session.result.js').default} GetSessionResult
   *
   * @returns {Promise<GetSessionResult>}
   */
  getSession(sessionId) {
    return this.idvService.getSession(sessionId);
  }

  /**
   * Deletes a previously created Yoti IDV session and all
   * of its related resources
   *
   * @param {string} sessionId
   *
   * @returns {Promise<void>}
   */
  deleteSession(sessionId) {
    return this.idvService.deleteSession(sessionId);
  }

  /**
   * Retrieves media related to a Yoti IDV session based
   * on the supplied media ID
   *
   * @param {string} sessionId
   * @param {string} mediaId
   *
   * @returns {Promise<import('../data_type/media.js').default | null>}
   */
  getMediaContent(sessionId, mediaId) {
    return this.idvService.getMediaContent(sessionId, mediaId);
  }

  /**
   * Deletes media related to a Yoti IDV session based
   * on the supplied media ID
   *
   * @param {string} sessionId
   * @param {string} mediaId
   *
   * @returns {Promise<void>}
   */
  deleteMediaContent(sessionId, mediaId) {
    return this.idvService.deleteMediaContent(sessionId, mediaId);
  }

  /**
   * Gets a list of supported documents.
   *
   * @param {boolean} includeNonLatin
   *
   * @typedef {import('../idv_service/support/supported.documents.response.js').default} SupportedDocumentsResponse
   *
   * @returns {Promise<SupportedDocumentsResponse>}
   */
  getSupportedDocuments(includeNonLatin) {
    return this.idvService.getSupportedDocuments(includeNonLatin);
  }

  /**
   * Creates a face capture resource
   * @param {string} sessionId
   *
   * @typedef {import('../idv_service/session/create/face_capture/create.face.capture.resource.payload.js').default} CreateFaceCaptureResourcePayload
   *
   * @param {CreateFaceCaptureResourcePayload} createFaceCaptureResourcePayload
   *
   * @typedef {import('../idv_service/session/retrieve/create.face.capture.resource.response.js').default} CreateFaceCaptureResourceResponse
   *
   * @returns {Promise<CreateFaceCaptureResourceResponse>}
   */
  createFaceCaptureResource(sessionId, createFaceCaptureResourcePayload) {
    return this.idvService.createFaceCaptureResource(
      sessionId,
      createFaceCaptureResourcePayload,
    );
  }

  /**
   * Uploads a face capture image
   * @param {string} sessionId
   * @param {string} resourceId
   *
   * @typedef {import('../idv_service/session/create/face_capture/upload.face.capture.image.payload.js').default} UploadFaceCaptureImagePayload
   *
   * @param {UploadFaceCaptureImagePayload} uploadFaceCaptureImagePayload
   *
   * @returns {Promise<void>}
   */
  uploadFaceCaptureImage(sessionId, resourceId, uploadFaceCaptureImagePayload) {
    return this.idvService.uploadFaceCaptureImage(
      sessionId,
      resourceId,
      uploadFaceCaptureImagePayload,
    );
  }

  /**
   * Fetches the configuration for the given sessionID.
   *
   * @param {string} sessionId
   *
   * @typedef {import('../idv_service/session/retrieve/configuration/session.configuration.response.js').default} SessionConfigurationResponse
   *
   * @returns {Promise<SessionConfigurationResponse>}
   */
  getSessionConfiguration(sessionId) {
    return this.idvService.getSessionConfiguration(sessionId);
  }

  /**
   * Fetches the tracked devices for the given sessionID.
   *
   * @param {string} sessionId
   *
   * @typedef {import('../idv_service/session/retrieve/devices/session.tracked.devices.response.js').default} SessionTrackedDevicesResponse
   *
   * @returns {Promise<SessionTrackedDevicesResponse>}
   */
  getSessionTrackedDevices(sessionId) {
    return this.idvService.getSessionTrackedDevices(sessionId);
  }

  /**
   * Deletes the tracked devices for given sessionID.
   *
   * @param {string} sessionId
   *
   * @returns {Promise<void>}
   */
  deleteSessionTrackedDevices(sessionId) {
    return this.idvService.deleteSessionTrackedDevices(sessionId);
  }

  /**
   * Creates a session PDF overview
   *
   * @typedef {import('../idv_service/session/create/pdf/create.session.overview.pdf.payload.js').default} CreateSessionOverviewPdfPayload
   *
   * @param {string} sessionId
   * @param {CreateSessionOverviewPdfPayload} createSessionOverviewPdfPayload
   *
   * @returns {Promise<import('../data_type/media.js').default | null>}
   */
  createSessionOverviewPdf(sessionId, createSessionOverviewPdfPayload) {
    return this.idvService.createSessionOverviewPdf(
      sessionId,
      createSessionOverviewPdfPayload,
    );
  }
}

export default IDVClient;
