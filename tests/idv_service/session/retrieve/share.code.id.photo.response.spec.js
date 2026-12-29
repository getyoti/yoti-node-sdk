import { beforeEach, describe, expect, it } from 'vitest';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';
import ShareCodeIdPhotoResponse from '../../../../src/idv_service/session/retrieve/share.code.id.photo.response.js';

describe('ShareCodeIdPhotoResponse', () => {
  let shareCodeIdPhotoResponse;

  beforeEach(() => {
    shareCodeIdPhotoResponse = new ShareCodeIdPhotoResponse({ media: {} });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(shareCodeIdPhotoResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
