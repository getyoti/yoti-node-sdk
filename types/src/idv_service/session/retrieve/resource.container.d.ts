export default ResourceContainer;
export type CheckResponse = import("./check.response.js").default;
declare class ResourceContainer {
    constructor(resources: any);
    /** @private */
    private idDocuments;
    /** @private */
    private supplementaryDocuments;
    /** @private */
    private livenessCapture;
    /** @private */
    private faceCapture;
    /** @private */
    private shareCodes;
    /**
     * Returns ID documents that were uploaded by the user
     *
     * @returns {IdDocumentResourceResponse[]}
     *   The list of ID documents
     */
    getIdDocuments(): IdDocumentResourceResponse[];
    /**
     * Returns supplementary documents that were uploaded by the user
     *
     * @returns {SupplementaryDocumentResourceResponse[]}
     *   The list of supplementary documents
     */
    getSupplementaryDocuments(): SupplementaryDocumentResourceResponse[];
    /**
     * Returns liveness resources uploaded by the user
     *
     * @returns {LivenessResourceResponse[]}
     *   The list of liveness resources
     */
    getLivenessCapture(): LivenessResourceResponse[];
    /**
     * @returns {ZoomLivenessResourceResponse[]}
     *   The list of Zoom liveness resources
     */
    getZoomLivenessResources(): ZoomLivenessResourceResponse[];
    /**
     * @returns {StaticLivenessResourceResponse[]}
     *   The list of Static liveness resources
     */
    getStaticLivenessResources(): StaticLivenessResourceResponse[];
    /**
     * Returns face resources uploaded by the user
     *
     * @returns {FaceCaptureResourceResponse[]}
     *   The list of face resources
     */
    getFaceCaptureResources(): FaceCaptureResourceResponse[];
    /**
     * Returns share-code resources
     *
     * @returns {ShareCodeResourceResponse[]}
     *   The list of share-code resources
     */
    getShareCodeResources(): ShareCodeResourceResponse[];
    /**
     * Returns a new resourceContainer with only the resources related to the check
     * @param checkResponse {CheckResponse}
     * @returns {ResourceContainer}
     */
    filterForCheck(checkResponse: CheckResponse): ResourceContainer;
}
import IdDocumentResourceResponse from './id.document.resource.response.js';
import SupplementaryDocumentResourceResponse from './supplementary.document.resource.response.js';
import LivenessResourceResponse from './liveness.resource.response.js';
import ZoomLivenessResourceResponse from './zoom.liveness.resource.response.js';
import StaticLivenessResourceResponse from './static.liveness.resource.response.js';
import FaceCaptureResourceResponse from './face.capture.resource.response.js';
import ShareCodeResourceResponse from './share.code.resource.response.js';
