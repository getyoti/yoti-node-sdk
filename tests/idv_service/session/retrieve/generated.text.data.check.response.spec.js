import { beforeEach, describe, expect, it } from 'vitest';
import GeneratedTextDataCheckResponse from '../../../../src/idv_service/session/retrieve/generated.text.data.check.response.js';

describe('GeneratedTextDataCheckResponse', () => {
  let generatedCheckResponse;

  beforeEach(() => {
    generatedCheckResponse = new GeneratedTextDataCheckResponse({
      id: 'some-id',
      type: 'some-type',
    });
  });

  describe('#getId', () => {
    it('should return ID', () => {
      expect(generatedCheckResponse.getId()).toBe('some-id');
    });
  });

  describe('#getType', () => {
    it('should return type', () => {
      expect(generatedCheckResponse.getType()).toBe('some-type');
    });
  });
});
