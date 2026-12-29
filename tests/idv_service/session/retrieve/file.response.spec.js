import { beforeEach, describe, expect, it } from 'vitest';
import FileResponse from '../../../../src/idv_service/session/retrieve/file.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('FileResponse', () => {
  let fileResponse;

  beforeEach(() => {
    fileResponse = new FileResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(fileResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
