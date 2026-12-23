import { beforeEach, describe, expect, it } from 'vitest';
import FaceCaptureImageResponse from '../../../../src/idv_service/session/retrieve/face.capture.image.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('FaceCaptureImageResponse', () => {
  let faceCaptureImageResponse;

  beforeEach(() => {
    faceCaptureImageResponse = new FaceCaptureImageResponse({ media: {} });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(faceCaptureImageResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
