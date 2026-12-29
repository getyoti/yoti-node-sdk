import { beforeEach, describe, expect, it } from 'vitest';
import FaceCaptureImageResponse from '../../../../src/idv_service/session/retrieve/face.capture.image.response.js';
import FaceCaptureResourceResponse from '../../../../src/idv_service/session/retrieve/face.capture.resource.response.js';

describe('FaceCaptureResourceResponse', () => {
  let faceCaptureResourceResponse;

  beforeEach(() => {
    faceCaptureResourceResponse = new FaceCaptureResourceResponse({
      image: {},
    });
  });

  describe('#getImage', () => {
    it('should return image', () => {
      expect(faceCaptureResourceResponse.getImage()).toBeInstanceOf(
        FaceCaptureImageResponse,
      );
    });
  });
});
