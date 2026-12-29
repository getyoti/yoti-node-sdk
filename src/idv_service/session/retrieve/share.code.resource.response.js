import Validation from '../../../yoti_common/validation.js';
import ResourceResponse from './resource.response.js';
import ShareCodeFileResponse from './share.code.file.response.js';
import ShareCodeIdPhotoResponse from './share.code.id.photo.response.js';
import ShareCodeLookupProfileResponse from './share.code.lookup.profile.response.js';
import ShareCodeReturnedProfileResponse from './share.code.returned.profile.response.js';

class ShareCodeResourceResponse extends ResourceResponse {
  constructor(resource) {
    super(resource);

    if (resource.lookup_profile) {
      Validation.isPlainObject(resource.lookup_profile, 'lookup_profile');
      /** @private */
      this.lookupProfile = new ShareCodeLookupProfileResponse(
        resource.lookup_profile,
      );
    }

    if (resource.returned_profile) {
      Validation.isPlainObject(resource.returned_profile, 'returned_profile');
      /** @private */
      this.returnedProfile = new ShareCodeReturnedProfileResponse(
        resource.returned_profile,
      );
    }

    if (resource.id_photo) {
      Validation.isPlainObject(resource.id_photo, 'id_photo');
      /** @private */
      this.idPhoto = new ShareCodeIdPhotoResponse(resource.id_photo);
    }

    if (resource.file) {
      Validation.isPlainObject(resource.file, 'file');
      /** @private */
      this.file = new ShareCodeFileResponse(resource.file);
    }
  }

  /**
   * @return ShareCodeLookupProfileResponse
   */
  getLookupProfile() {
    return this.lookupProfile;
  }

  /**
   * @return ShareCodeReturnedProfileResponse
   */
  getReturnedProfile() {
    return this.returnedProfile;
  }

  /**
   * @return ShareCodeIdPhotoResponse
   */
  getIdPhoto() {
    return this.idPhoto;
  }

  /**
   * @return ShareCodeFileResponse
   */
  getFile() {
    return this.file;
  }
}

export default ShareCodeResourceResponse;
