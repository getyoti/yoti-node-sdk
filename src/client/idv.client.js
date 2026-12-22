import * as config from '../../config/index.js';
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
   * @param {string} sdkId
   * @param {string|Buffer} pem
   * @param {{apiUrl?: string}} options
   */
  constructor(sdkId, pem, { apiUrl } = {}) {
    const options = {
      apiUrl: apiUrl || config.yoti.idvApi,
    };
    /** @private */
    this.idvService = new IDVService(sdkId, pem, options);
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

  /**
   *
   * @typedef {import('../idv_service/applicant/create/applicant.description.js').default} ApplicantDescription
   * @param {ApplicantDescription} applicantDescription
   *
   * @typedef {import('../idv_service/applicant/create/create.applicant.result.js').default} CreateApplicantResult
   *
   * @returns {Promise<CreateApplicantResult>}
   */
  createApplicant(applicantDescription) {
    return this.idvService.createApplicant(applicantDescription);
  }

  /**
   * @param {string} applicantId
   *
   * @typedef {import('../idv_service/applicant/retrieve/get.applicant.result.js').default} GetApplicantResult
   *
   * @returns {Promise<GetApplicantResult>}
   */
  getApplicant(applicantId) {
    return this.idvService.getApplicant(applicantId);
  }

  /**
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */
  deleteApplicant(applicantId) {
    return this.idvService.deleteApplicant(applicantId);
  }

  /**
   * @param {string} applicantId
   *
   * @typedef {import('../idv_service/applicant/create/applicant.face.js').default} ApplicantFace
   * @param {ApplicantFace} applicantFace
   *
   * @typedef {import('../idv_service/applicant/create/add.applicant.face.result.js').default} AddApplicantFaceResult
   *
   * @returns {Promise<AddApplicantFaceResult>}
   */
  addApplicantFace(applicantId, applicantFace) {
    return this.idvService.addApplicantFace(applicantId, applicantFace);
  }

  /**
   *
   * @param {string} applicantId
   * @param {string} faceId
   *
   * @returns {Promise<void>}
   */
  removeApplicantFace(applicantId, faceId) {
    return this.idvService.removeApplicantFace(applicantId, faceId);
  }

  /**
   *
   * @typedef {import('../idv_service/applicant/create/pool.description.js').default} PoolDescription
   * @param {PoolDescription} poolDescription
   *
   * @typedef {import('../idv_service/applicant/create/create.pool.result.js').default} CreatePoolResult
   *
   * @returns {Promise<CreatePoolResult>}
   */
  createPool(poolDescription) {
    return this.idvService.createPool(poolDescription);
  }

  /**
   *
   * @param {string} poolId
   *
   * @typedef {import('../idv_service/applicant/retrieve/get.pool.result.js').default} GetPoolResult
   *
   * @returns {Promise<GetPoolResult>}
   */
  getPool(poolId) {
    return this.idvService.getPool(poolId);
  }

  /**
   *
   * @param {string} poolId
   *
   * @returns {Promise<void>}
   */
  deletePool(poolId) {
    return this.idvService.deletePool(poolId);
  }

  /**
   *
   * @param {string} poolId
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */
  addApplicantToPool(poolId, applicantId) {
    return this.idvService.addApplicantToPool(poolId, applicantId);
  }

  /**
   *
   * @param {string} poolId
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */

  removeApplicantFromPool(poolId, applicantId) {
    return this.idvService.removeApplicantFromPool(poolId, applicantId);
  }
}

export default IDVClient;
