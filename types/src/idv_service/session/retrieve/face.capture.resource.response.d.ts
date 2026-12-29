export default FaceCaptureResourceResponse;
declare class FaceCaptureResourceResponse extends ResourceResponse {
    /** @private */
    private image;
    /**
     * @return FaceCaptureImageResponse
     */
    getImage(): FaceCaptureImageResponse;
}
import ResourceResponse from './resource.response.js';
import FaceCaptureImageResponse from './face.capture.image.response.js';
