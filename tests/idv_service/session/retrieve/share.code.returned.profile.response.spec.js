import { beforeEach, describe, expect, it } from 'vitest';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';
import ShareCodeReturnedProfileResponse from '../../../../src/idv_service/session/retrieve/share.code.returned.profile.response.js';

describe('ShareCodeReturnedProfileResponse', () => {
  let shareCodeReturnedProfileResponse;

  beforeEach(() => {
    shareCodeReturnedProfileResponse = new ShareCodeReturnedProfileResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(shareCodeReturnedProfileResponse.getMedia()).toBeInstanceOf(
        MediaResponse,
      );
    });
  });
});
