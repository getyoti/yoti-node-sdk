import { beforeEach, describe, expect, it } from 'vitest';
import FrameResponse from '../../../../src/idv_service/session/retrieve/frame.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('FrameResponse', () => {
  let frameResponse;

  beforeEach(() => {
    frameResponse = new FrameResponse({
      media: {},
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(frameResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
