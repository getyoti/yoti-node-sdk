import * as config from '../../config/index.js';
import Media from '../data_type/media.js';
import { ContentType } from '../request/constants.js';
import Payload from '../request/payload.js';
import RequestBuilder from '../request/request.builder.js';
import Validation from '../yoti_common/validation.js';
import AddApplicantFaceResult from './applicant/create/add.applicant.face.result.js';
import ApplicantFace from './applicant/create/applicant.face.js';
import ApplicantPayload from './applicant/create/applicant.payload.js';
import CreateApplicantResult from './applicant/create/create.applicant.result.js';
import CreatePoolResult from './applicant/create/create.pool.result.js';
import PoolPayload from './applicant/create/pool.payload.js';
import GetApplicantResult from './applicant/retrieve/get.applicant.result.js';
import GetPoolResult from './applicant/retrieve/get.pool.result.js';
import IDVError from './idv.error.js';
import CreateSessionResult from './session/create/create.session.result.js';
import CreateFaceCaptureResourcePayload from './session/create/face_capture/create.face.capture.resource.payload.js';
import UploadFaceCaptureImagePayload from './session/create/face_capture/upload.face.capture.image.payload.js';
import CreateSessionOverviewPdfPayload from './session/create/pdf/create.session.overview.pdf.payload.js';
import SessionSpecification from './session/create/session.specification.js';
import SessionConfigurationResponse from './session/retrieve/configuration/session.configuration.response.js';
import CreateFaceCaptureResourceResponse from './session/retrieve/create.face.capture.resource.response.js';
import SessionTrackedDevicesResponse from './session/retrieve/devices/session.tracked.devices.response.js';
import GetSessionResult from './session/retrieve/get.session.result.js';
import SupportedDocumentsResponse from './support/supported.documents.response.js';

const DEFAULT_API_URL = config.yoti.idvApi;

/**
 * @param {string} sessionId
 *
 * @returns {string}
 */
const sessionPath = (sessionId) => `/sessions/${sessionId}`;

/**
 * @param {string} sessionId
 * @param {string} mediaId
 *
 * @returns {string}
 */
const mediaContentPath = (sessionId, mediaId) =>
  `${sessionPath(sessionId)}/media/${mediaId}/content`;

/**
 * Service Class to handle interactions with the IDV API
 *
 * @class IDVService
 */
class IDVService {
  /**
   * @param {string} sdkId
   * @param {string|Buffer} pem
   * @param {{apiUrl?: string}} options
   */
  constructor(sdkId, pem, { apiUrl = DEFAULT_API_URL } = {}) {
    Validation.isString(sdkId, 'sdkId');
    Validation.notNullOrEmpty(pem, 'pem');

    /** @protected */
    this.sdkId = sdkId;
    /** @protected */
    this.pem = pem;
    /** @protected */
    this.apiUrl = apiUrl;
  }

  /**
   * Uses the supplied session specification to create a session
   *
   * @param {SessionSpecification} sessionSpecification
   *
   * @returns {Promise<CreateSessionResult>}
   */
  createSession(sessionSpecification) {
    Validation.instanceOf(
      sessionSpecification,
      SessionSpecification,
      'sessionSpecification',
    );

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint('/sessions')
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload(sessionSpecification))
      .withHeader('Content-Type', 'application/json')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(
              new CreateSessionResult(response.getParsedResponse()),
            );
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Retrieves the current state of a given session
   *
   * @param {string} sessionId
   *
   * @returns {Promise<GetSessionResult>}
   */
  getSession(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(sessionPath(sessionId))
      .withQueryParam('sdkId', this.sdkId)
      .withGet()
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(new GetSessionResult(response.getParsedResponse()));
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Deletes a session and all of its associated content
   *
   * @param {string} sessionId
   *
   * @returns {Promise}
   */
  deleteSession(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(sessionPath(sessionId))
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Retrieves {@link Media} content for a given session and media ID
   *
   * @param {string} sessionId
   * @param {string} mediaId
   *
   * @returns {Promise<Media | null>}
   */
  getMediaContent(sessionId, mediaId) {
    Validation.isString(sessionId, 'sessionId');
    Validation.isString(mediaId, 'mediaId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(mediaContentPath(sessionId, mediaId))
      .withQueryParam('sdkId', this.sdkId)
      .withGet()
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute(true)
        .then((response) => {
          try {
            if (response.statusCode === 204) {
              return resolve(null);
            }

            const contentType = response.getHeaders()['content-type'];
            const mimeType = contentType ? contentType.split(';')[0] : '';

            let content = response.getBody();
            if (!Buffer.isBuffer(content)) {
              content = Buffer.from(content || '');
            }

            return resolve(new Media(content, mimeType));
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Deletes media content for a given session and media ID
   *
   * @param {string} sessionId
   * @param {string} mediaId
   *
   * @returns {Promise}
   */
  deleteMediaContent(sessionId, mediaId) {
    Validation.isString(sessionId, 'sessionId');
    Validation.isString(mediaId, 'mediaId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(mediaContentPath(sessionId, mediaId))
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute(true)
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Gets a list of supported documents.
   *
   * @param {boolean} includeNonLatin
   *
   * @returns {Promise<SupportedDocumentsResponse>}
   */
  getSupportedDocuments(includeNonLatin) {
    const requestBuilder = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint('/supported-documents')
      .withGet();

    if (includeNonLatin) {
      requestBuilder.withQueryParam('includeNonLatin', true);
    }

    const request = requestBuilder.build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) =>
          resolve(new SupportedDocumentsResponse(response.getParsedResponse())),
        )
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Creates a face capture resource
   * @param {string} sessionId
   * @param {CreateFaceCaptureResourcePayload} createFaceCaptureResourcePayload
   *
   * @returns {Promise<CreateFaceCaptureResourceResponse>}
   */
  createFaceCaptureResource(sessionId, createFaceCaptureResourcePayload) {
    Validation.isString(sessionId, 'sessionId');
    Validation.instanceOf(
      createFaceCaptureResourcePayload,
      CreateFaceCaptureResourcePayload,
      'createFaceCaptureResourcePayload',
    );

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`sessions/${sessionId}/resources/face-capture`)
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload(createFaceCaptureResourcePayload))
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(
              new CreateFaceCaptureResourceResponse(
                response.getParsedResponse(),
              ),
            );
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Uploads a face capture image
   * @param {string} sessionId
   * @param {string} resourceId
   * @param {UploadFaceCaptureImagePayload} uploadFaceCaptureImagePayload
   *
   */
  uploadFaceCaptureImage(sessionId, resourceId, uploadFaceCaptureImagePayload) {
    Validation.isString(sessionId, 'sessionId');
    Validation.isString(resourceId, 'resourceId');
    Validation.instanceOf(
      uploadFaceCaptureImagePayload,
      UploadFaceCaptureImagePayload,
      'uploadFaceCaptureImagePayload',
    );

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(
        `/sessions/${sessionId}/resources/face-capture/${resourceId}/image`,
      )
      .withQueryParam('sdkId', this.sdkId)
      .withPut()
      .withPayload(
        new Payload(uploadFaceCaptureImagePayload, ContentType.FORM_DATA),
      )
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(resolve)
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * @param {string} sessionId
   *
   * @returns {Promise<SessionConfigurationResponse>}
   */
  getSessionConfiguration(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/sessions/${sessionId}/configuration`)
      .withQueryParam('sdkId', this.sdkId)
      .withGet()
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) =>
          resolve(
            new SessionConfigurationResponse(response.getParsedResponse()),
          ),
        )
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * @param {string} sessionId
   *
   * @returns {Promise<SessionTrackedDevicesResponse>}
   */
  getSessionTrackedDevices(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/sessions/${sessionId}/tracked-devices`)
      .withQueryParam('sdkId', this.sdkId)
      .withGet()
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) =>
          resolve(
            new SessionTrackedDevicesResponse(response.getParsedResponse()),
          ),
        )
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Deletes tracked devices for a given session
   *
   * @param {string} sessionId
   *
   * @returns {Promise}
   */
  deleteSessionTrackedDevices(sessionId) {
    Validation.isString(sessionId, 'sessionId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/sessions/${sessionId}/tracked-devices`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute(true)
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Creates a session PDF overview
   * @param {string} sessionId
   * @param {CreateSessionOverviewPdfPayload} createSessionOverviewPdfPayload
   *
   * @returns {Promise<Media>}
   */
  createSessionOverviewPdf(sessionId, createSessionOverviewPdfPayload) {
    Validation.isString(sessionId, 'sessionId');
    Validation.instanceOf(
      createSessionOverviewPdfPayload,
      CreateSessionOverviewPdfPayload,
      'createSessionOverviewPdfPayload',
    );

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`sessions/${sessionId}/pdf`)
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload(createSessionOverviewPdfPayload))
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute(true)
        .then((response) => {
          const contentType = response.getHeaders()['content-type'];
          const mimeType = contentType ? contentType.split(';')[0] : '';

          let content = response.getBody();
          if (!Buffer.isBuffer(content)) {
            content = Buffer.from(content || '');
          }

          return resolve(new Media(content, mimeType));
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Uses the supplied applicant payload to create an applicant
   *
   * @param {ApplicantPayload} applicantPayload
   *
   * @returns {Promise<CreateApplicantResult>}
   */
  createApplicant(applicantPayload) {
    Validation.instanceOf(
      applicantPayload,
      ApplicantPayload,
      'applicantPayload',
    );

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint('/applicants')
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload(applicantPayload))
      .withHeader('Content-Type', 'application/json')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(
              new CreateApplicantResult(response.getParsedResponse()),
            );
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Fetches and returns an applicant
   *
   * @param {string} applicantId
   *
   * @returns {Promise<GetApplicantResult>}
   */
  getApplicant(applicantId) {
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/applicants/${applicantId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withGet()
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(
              new GetApplicantResult(response.getParsedResponse()),
            );
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Deletes an applicant
   *
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */
  deleteApplicant(applicantId) {
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/applicants/${applicantId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Adds a face to an applicant
   *
   * @param {string} applicantId
   * @param {ApplicantFace} applicantFace
   *
   * @returns {Promise<AddApplicantFaceResult>}
   */
  addApplicantFace(applicantId, applicantFace) {
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');
    Validation.instanceOf(applicantFace, ApplicantFace, 'applicantFace');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/applicants/${applicantId}/faces`)
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload({ face: applicantFace }))
      .withHeader('Content-Type', 'application/json')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(
              new AddApplicantFaceResult(response.getParsedResponse()),
            );
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Removes a face from an applicant
   *
   * @param {string} applicantId
   * @param {string} faceId
   *
   * @returns {Promise<void>}
   */
  removeApplicantFace(applicantId, faceId) {
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');
    Validation.isString(faceId, 'faceId');
    Validation.notNullOrEmpty(faceId, 'faceId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/applicants/${applicantId}/faces/${faceId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Uses a pool payload to create an applicant
   *
   * @param {PoolPayload} poolPayload
   *
   * @returns {Promise<CreatePoolResult>}
   */
  createPool(poolPayload) {
    Validation.instanceOf(poolPayload, PoolPayload, 'poolPayload');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint('/pools')
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload(poolPayload))
      .withHeader('Content-Type', 'application/json')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(new CreatePoolResult(response.getParsedResponse()));
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Deletes a existing pool
   *
   * @param {string} poolId
   *
   * @returns {Promise<void>}
   */
  deletePool(poolId) {
    Validation.isString(poolId, 'poolId');
    Validation.notNullOrEmpty(poolId, 'poolId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/pools/${poolId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Fetches and returns a pool
   *
   * @param {string} poolId
   * @return {Promise<GetPoolResult>}
   */
  getPool(poolId) {
    Validation.isString(poolId, 'poolId');
    Validation.notNullOrEmpty(poolId, 'poolId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/pools/${poolId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('GET')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then((response) => {
          try {
            return resolve(new GetPoolResult(response.getParsedResponse()));
          } catch (err) {
            return reject(new IDVError(err));
          }
        })
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Adds an applicant to a pool
   *
   * @param {string} poolId
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */
  addApplicantToPool(poolId, applicantId) {
    Validation.isString(poolId, 'poolId');
    Validation.notNullOrEmpty(poolId, 'poolId');
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/pools/${poolId}/applicants`)
      .withQueryParam('sdkId', this.sdkId)
      .withPost()
      .withPayload(new Payload({ applicant_id: applicantId }))
      .withHeader('Content-Type', 'application/json')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }

  /**
   * Removes an applicant from a pool
   *
   * @param {string} poolId
   * @param {string} applicantId
   *
   * @returns {Promise<void>}
   */
  removeApplicantFromPool(poolId, applicantId) {
    Validation.isString(poolId, 'poolId');
    Validation.notNullOrEmpty(poolId, 'poolId');
    Validation.isString(applicantId, 'applicantId');
    Validation.notNullOrEmpty(applicantId, 'applicantId');

    const request = new RequestBuilder()
      .withPemString(this.pem.toString())
      .withBaseUrl(this.apiUrl)
      .withEndpoint(`/pools/${poolId}/applicants/${applicantId}`)
      .withQueryParam('sdkId', this.sdkId)
      .withMethod('DELETE')
      .build();

    return new Promise((resolve, reject) => {
      request
        .execute()
        .then(() => resolve())
        .catch((err) => reject(new IDVError(err)));
    });
  }
}

export default IDVService;
