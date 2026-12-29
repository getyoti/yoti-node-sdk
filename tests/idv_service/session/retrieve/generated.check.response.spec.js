import { beforeEach, describe, expect, it } from 'vitest';
import GeneratedCheckResponse from '../../../../src/idv_service/session/retrieve/generated.check.response.js';

describe('GeneratedCheckResponse', () => {
  let generatedCheckResponse;

  beforeEach(() => {
    generatedCheckResponse = new GeneratedCheckResponse({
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
