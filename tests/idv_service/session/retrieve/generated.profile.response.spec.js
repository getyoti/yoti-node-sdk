import { beforeEach, describe, expect, it } from 'vitest';
import GeneratedProfileResponse from '../../../../src/idv_service/session/retrieve/generated.profile.response.js';
import MediaResponse from '../../../../src/idv_service/session/retrieve/media.response.js';

describe('GeneratedProfileResponse', () => {
  let generatedProfileResponse;

  beforeEach(() => {
    generatedProfileResponse = new GeneratedProfileResponse({
      media: {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'JSON',
        created: '2021-02-16T17:02:53.519Z',
        last_updated: '2021-02-16T17:02:53.519Z',
      },
    });
  });

  describe('#getMedia', () => {
    it('should return media', () => {
      expect(generatedProfileResponse.getMedia()).toBeInstanceOf(MediaResponse);
    });
  });
});
