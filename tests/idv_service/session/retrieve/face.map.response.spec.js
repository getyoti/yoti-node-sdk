import { beforeEach, describe, expect, it } from 'vitest';
import FaceMapResponse from '../../../../src/idv_service/session/retrieve/face.map.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('FaceMapResponse', () => {
  let faceMapResponse;

  beforeEach(() => {
    faceMapResponse = new FaceMapResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(faceMapResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
