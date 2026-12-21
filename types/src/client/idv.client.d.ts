export default IDVClient;
/**
 * Client used for communication with the Yoti IDV service
 *
 * The {@code IDVClient} facilitates requests to the Yoti IDV service
 *
 * @class IDVClient
 */
declare class IDVClient {
    /**
     * @param {string} sdkId
     * @param {string|Buffer|null} pem Not required when options.signer is provided, which takes precedence.
     * @param {{apiUrl?: string, signer?: import('../request/request.builder.js').RequestSigner}} options
     */
    constructor(sdkId: string, pem: string | Buffer | null, { apiUrl, signer }?: {
        apiUrl?: string;
        signer?: import("../request/request.builder.js").RequestSigner;
    });
    /** @private */
    private idvService;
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
    createSession(sessionSpecification: import("../idv_service/session/create/session.specification.js").default): Promise<import("../idv_service/session/create/create.session.result.js").default>;
    /**
     * Retrieves the state of a previously created Yoti IDV session
     *
     * @param {string} sessionId
     *
     * @typedef {import('../idv_service/session/retrieve/get.session.result.js').default} GetSessionResult
     *
     * @returns {Promise<GetSessionResult>}
     */
    getSession(sessionId: string): Promise<import("../idv_service/session/retrieve/get.session.result.js").default>;
    /**
     * Deletes a previously created Yoti IDV session and all
     * of its related resources
     *
     * @param {string} sessionId
     *
     * @returns {Promise<void>}
     */
    deleteSession(sessionId: string): Promise<void>;
    /**
     * Retrieves media related to a Yoti IDV session based
     * on the supplied media ID
     *
     * @param {string} sessionId
     * @param {string} mediaId
     *
     * @returns {Promise<import('../data_type/media.js').default | null>}
     */
    getMediaContent(sessionId: string, mediaId: string): Promise<import("../data_type/media.js").default | null>;
    /**
     * Deletes media related to a Yoti IDV session based
     * on the supplied media ID
     *
     * @param {string} sessionId
     * @param {string} mediaId
     *
     * @returns {Promise<void>}
     */
    deleteMediaContent(sessionId: string, mediaId: string): Promise<void>;
    /**
     * Gets a list of supported documents.
     *
     * @param {boolean} includeNonLatin
     *
     * @typedef {import('../idv_service/support/supported.documents.response.js').default} SupportedDocumentsResponse
     *
     * @returns {Promise<SupportedDocumentsResponse>}
     */
    getSupportedDocuments(includeNonLatin: boolean): Promise<import("../idv_service/support/supported.documents.response.js").default>;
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
    createFaceCaptureResource(sessionId: string, createFaceCaptureResourcePayload: import("../idv_service/session/create/face_capture/create.face.capture.resource.payload.js").default): Promise<import("../idv_service/session/retrieve/create.face.capture.resource.response.js").default>;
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
    uploadFaceCaptureImage(sessionId: string, resourceId: string, uploadFaceCaptureImagePayload: import("../idv_service/session/create/face_capture/upload.face.capture.image.payload.js").default): Promise<void>;
    /**
     * Fetches the configuration for the given sessionID.
     *
     * @param {string} sessionId
     *
     * @typedef {import('../idv_service/session/retrieve/configuration/session.configuration.response.js').default} SessionConfigurationResponse
     *
     * @returns {Promise<SessionConfigurationResponse>}
     */
    getSessionConfiguration(sessionId: string): Promise<import("../idv_service/session/retrieve/configuration/session.configuration.response.js").default>;
    /**
     * Fetches the tracked devices for the given sessionID.
     *
     * @param {string} sessionId
     *
     * @typedef {import('../idv_service/session/retrieve/devices/session.tracked.devices.response.js').default} SessionTrackedDevicesResponse
     *
     * @returns {Promise<SessionTrackedDevicesResponse>}
     */
    getSessionTrackedDevices(sessionId: string): Promise<import("../idv_service/session/retrieve/devices/session.tracked.devices.response.js").default>;
    /**
     * Deletes the tracked devices for given sessionID.
     *
     * @param {string} sessionId
     *
     * @returns {Promise<void>}
     */
    deleteSessionTrackedDevices(sessionId: string): Promise<void>;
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
    createSessionOverviewPdf(sessionId: string, createSessionOverviewPdfPayload: import("../idv_service/session/create/pdf/create.session.overview.pdf.payload.js").default): Promise<import("../data_type/media.js").default | null>;
}
