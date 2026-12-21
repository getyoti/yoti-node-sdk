import { beforeEach, describe, expect, it } from 'vitest';
import ShareCodeFileResponse from '../../../../src/idv_service/session/retrieve/share.code.file.response.js';
import ShareCodeIdPhotoResponse from '../../../../src/idv_service/session/retrieve/share.code.id.photo.response.js';
import ShareCodeLookupProfileResponse from '../../../../src/idv_service/session/retrieve/share.code.lookup.profile.response.js';
import ShareCodeResourceResponse from '../../../../src/idv_service/session/retrieve/share.code.resource.response.js';
import ShareCodeReturnedProfileResponse from '../../../../src/idv_service/session/retrieve/share.code.returned.profile.response.js';

describe('FaceCaptureResourceResponse', () => {
  let shareCodeResourceResponse;

  beforeEach(() => {
    shareCodeResourceResponse = new ShareCodeResourceResponse({
      lookup_profile: {},
      returned_profile: {},
      id_photo: {},
      file: {},
    });
  });

  describe('#getLookupProfile', () => {
    it('should return the lookupProfile', () => {
      expect(shareCodeResourceResponse.getLookupProfile()).toBeInstanceOf(
        ShareCodeLookupProfileResponse,
      );
    });
  });

  describe('#getReturnedProfile', () => {
    it('should return the returnedProfile', () => {
      expect(shareCodeResourceResponse.getReturnedProfile()).toBeInstanceOf(
        ShareCodeReturnedProfileResponse,
      );
    });
  });

  describe('#getIdPhoto', () => {
    it('should return the idPhoto', () => {
      expect(shareCodeResourceResponse.getIdPhoto()).toBeInstanceOf(
        ShareCodeIdPhotoResponse,
      );
    });
  });

  describe('#getFile', () => {
    it('should return the file', () => {
      expect(shareCodeResourceResponse.getFile()).toBeInstanceOf(
        ShareCodeFileResponse,
      );
    });
  });
});
