import { beforeEach, describe, expect, it } from 'vitest';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';
import ShareCodeLookupProfileResponse from '../../../../src/idv_service/session/retrieve/share.code.lookup.profile.response.js';

describe('ShareCodeLookupProfileResponse', () => {
  let shareCodeLookupProfileResponse;

  beforeEach(() => {
    shareCodeLookupProfileResponse = new ShareCodeLookupProfileResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(shareCodeLookupProfileResponse.getMedia()).toBeInstanceOf(
        MediaResponse,
      );
    });
  });
});
