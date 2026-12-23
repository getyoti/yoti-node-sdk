export default ShareCodeResourceResponse;
declare class ShareCodeResourceResponse extends ResourceResponse {
    /** @private */
    private lookupProfile;
    /** @private */
    private returnedProfile;
    /** @private */
    private idPhoto;
    /** @private */
    private file;
    /**
     * @return ShareCodeLookupProfileResponse
     */
    getLookupProfile(): ShareCodeLookupProfileResponse;
    /**
     * @return ShareCodeReturnedProfileResponse
     */
    getReturnedProfile(): ShareCodeReturnedProfileResponse;
    /**
     * @return ShareCodeIdPhotoResponse
     */
    getIdPhoto(): ShareCodeIdPhotoResponse;
    /**
     * @return ShareCodeFileResponse
     */
    getFile(): ShareCodeFileResponse;
}
import ResourceResponse from './resource.response.js';
import ShareCodeLookupProfileResponse from './share.code.lookup.profile.response.js';
import ShareCodeReturnedProfileResponse from './share.code.returned.profile.response.js';
import ShareCodeIdPhotoResponse from './share.code.id.photo.response.js';
import ShareCodeFileResponse from './share.code.file.response.js';
