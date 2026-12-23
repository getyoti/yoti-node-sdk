export default CaptureResponse;
export type RequiredResourceResponse = import("./required.resource.response.js").default;
declare class CaptureResponse {
    /**
     * @param {object} capture
     */
    constructor(capture: object);
    /** @private */
    private biometricConsent;
    /** @private */
    private requiredResources;
    /**
     * Returns a String enum of the state of biometric consent
     *
     * return if biometric consent needs to be captured
     *
     * @return {string | null}
     */
    getBiometricConsent(): string | null;
    /**
     * Returns a list of required resources, in order to satisfy the sessions
     * requirements
     *
     * return the list of required resources
     *
     * @return {RequiredResourceResponse[]}
     */
    getRequiredResources(): RequiredResourceResponse[];
    /**
     * Returns a list of all the document resource
     * requirements (including ID and supplementary documents)
     * @return {RequiredDocumentResourceResponse[]}
     */
    getDocumentResourceRequirements(): RequiredDocumentResourceResponse[];
    /**
     * Returns a list of all the ID document resource requirements
     *
     * @return {RequiredIdDocumentResourceResponse[]}
     */
    getIdDocumentResourceRequirements(): RequiredIdDocumentResourceResponse[];
    /**
     * Returns a list of all the supplementary document resource requirements
     *
     * @return {RequiredSupplementaryDocumentResourceResponse[]}
     */
    getSupplementaryResourceRequirements(): RequiredSupplementaryDocumentResourceResponse[];
    /**
     * Returns a list of all the liveness resource requirements
     *
     * @return {RequiredLivenessResourceResponse[]}
     */
    getLivenessResourceRequirements(): RequiredLivenessResourceResponse[];
    /**
     * Returns a list of all the zoom liveness resource requirements
     *
     * @return {RequiredZoomLivenessResourceResponse[]}
     */
    getZoomLivenessResourceRequirements(): RequiredZoomLivenessResourceResponse[];
    /**
     * Returns a list of all the Face Capture resource requirements
     *
     * @return {RequiredFaceCaptureResourceResponse[]}
     */
    getFaceCaptureResourceRequirements(): RequiredFaceCaptureResourceResponse[];
}
import RequiredDocumentResourceResponse from './document/required.document.resource.response.js';
import RequiredIdDocumentResourceResponse from './document/required.id.document.resource.response.js';
import RequiredSupplementaryDocumentResourceResponse from './document/required.supplementary.document.resource.response.js';
import RequiredLivenessResourceResponse from './liveness/required.liveness.resource.response.js';
import RequiredZoomLivenessResourceResponse from './liveness/required.zoom.liveness.resource.response.js';
import RequiredFaceCaptureResourceResponse from './face_capture/required.face.capture.resource.response.js';
