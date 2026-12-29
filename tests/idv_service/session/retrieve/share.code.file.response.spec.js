import { beforeEach, describe, expect, it } from 'vitest';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';
import ShareCodeFileResponse from '../../../../src/idv_service/session/retrieve/share.code.file.response.js';

describe('ShareCodeFileImageResponse', () => {
  let shareCodeFileResponse;

  beforeEach(() => {
    shareCodeFileResponse = new ShareCodeFileResponse({ media: {} });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(shareCodeFileResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
