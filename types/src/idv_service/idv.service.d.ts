export default IDVService;
/**
 * Service Class to handle interactions with the IDV API
 *
 * @class IDVService
 */
declare class IDVService {
    /**
     * @param {string} sdkId
     * @param {string|Buffer|null} pem Not required when options.signer is provided, which takes precedence.
     * @param {{apiUrl?: string, signer?: import('../request/request.builder.js').RequestSigner}} options
     */
    constructor(sdkId: string, pem: string | Buffer | null, { apiUrl, signer }?: {
        apiUrl?: string;
        signer?: import("../request/request.builder.js").RequestSigner;
    });
    /** @protected */
    protected sdkId: string;
    /** @protected */
    protected pem: string | Buffer<ArrayBufferLike>;
    /** @protected */
    protected apiUrl: string;
    /** @protected */
    protected signer: import("../request/request.builder.js").RequestSigner;
    /**
     * @protected
     *
     * @returns {RequestBuilder}
     */
    protected createRequestBuilder(): RequestBuilder;
    /**
     * Uses the supplied session specification to create a session
     *
     * @param {SessionSpecification} sessionSpecification
     *
     * @returns {Promise<CreateSessionResult>}
     */
    createSession(sessionSpecification: SessionSpecification): Promise<CreateSessionResult>;
    /**
     * Retrieves the current state of a given session
     *
     * @param {string} sessionId
     *
     * @returns {Promise<GetSessionResult>}
     */
    getSession(sessionId: string): Promise<GetSessionResult>;
    /**
     * Deletes a session and all of its associated content
     *
     * @param {string} sessionId
     *
     * @returns {Promise}
     */
    deleteSession(sessionId: string): Promise<any>;
    /**
     * Retrieves {@link Media} content for a given session and media ID
     *
     * @param {string} sessionId
     * @param {string} mediaId
     *
     * @returns {Promise<Media | null>}
     */
    getMediaContent(sessionId: string, mediaId: string): Promise<Media | null>;
    /**
     * Deletes media content for a given session and media ID
     *
     * @param {string} sessionId
     * @param {string} mediaId
     *
     * @returns {Promise}
     */
    deleteMediaContent(sessionId: string, mediaId: string): Promise<any>;
    /**
     * Gets a list of supported documents.
     *
     * @param {boolean} includeNonLatin
     *
     * @returns {Promise<SupportedDocumentsResponse>}
     */
    getSupportedDocuments(includeNonLatin: boolean): Promise<SupportedDocumentsResponse>;
    /**
     * Creates a face capture resource
     * @param {string} sessionId
     * @param {CreateFaceCaptureResourcePayload} createFaceCaptureResourcePayload
     *
     * @returns {Promise<CreateFaceCaptureResourceResponse>}
     */
    createFaceCaptureResource(sessionId: string, createFaceCaptureResourcePayload: CreateFaceCaptureResourcePayload): Promise<CreateFaceCaptureResourceResponse>;
    /**
     * Uploads a face capture image
     * @param {string} sessionId
     * @param {string} resourceId
     * @param {UploadFaceCaptureImagePayload} uploadFaceCaptureImagePayload
     *
     */
    uploadFaceCaptureImage(sessionId: string, resourceId: string, uploadFaceCaptureImagePayload: UploadFaceCaptureImagePayload): Promise<any>;
    /**
     * @param {string} sessionId
     *
     * @returns {Promise<SessionConfigurationResponse>}
     */
    getSessionConfiguration(sessionId: string): Promise<SessionConfigurationResponse>;
    /**
     * @param {string} sessionId
     *
     * @returns {Promise<SessionTrackedDevicesResponse>}
     */
    getSessionTrackedDevices(sessionId: string): Promise<SessionTrackedDevicesResponse>;
    /**
     * Deletes tracked devices for a given session
     *
     * @param {string} sessionId
     *
     * @returns {Promise}
     */
    deleteSessionTrackedDevices(sessionId: string): Promise<any>;
    /**
     * Creates a session PDF overview
     * @param {string} sessionId
     * @param {CreateSessionOverviewPdfPayload} createSessionOverviewPdfPayload
     *
     * @returns {Promise<Media>}
     */
    createSessionOverviewPdf(sessionId: string, createSessionOverviewPdfPayload: CreateSessionOverviewPdfPayload): Promise<Media>;
}
import RequestBuilder from '../request/request.builder.js';
import SessionSpecification from './session/create/session.specification.js';
import CreateSessionResult from './session/create/create.session.result.js';
import GetSessionResult from './session/retrieve/get.session.result.js';
import Media from '../data_type/media.js';
import SupportedDocumentsResponse from './support/supported.documents.response.js';
import CreateFaceCaptureResourcePayload from './session/create/face_capture/create.face.capture.resource.payload.js';
import CreateFaceCaptureResourceResponse from './session/retrieve/create.face.capture.resource.response.js';
import UploadFaceCaptureImagePayload from './session/create/face_capture/upload.face.capture.image.payload.js';
import SessionConfigurationResponse from './session/retrieve/configuration/session.configuration.response.js';
import SessionTrackedDevicesResponse from './session/retrieve/devices/session.tracked.devices.response.js';
import CreateSessionOverviewPdfPayload from './session/create/pdf/create.session.overview.pdf.payload.js';
