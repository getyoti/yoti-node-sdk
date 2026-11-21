import { beforeEach, describe, expect, it } from 'vitest';
import RecommendationResponse from '../../../../src/idv_service/session/retrieve/recommendation.response.js';

describe('RecommendationResponse', () => {
  let recommendationResponse;

  beforeEach(() => {
    recommendationResponse = new RecommendationResponse({
      value: 'some-value',
      reason: 'some-reason',
      recovery_suggestion: 'some-suggestion',
    });
  });

  describe('#getValue', () => {
    it('should return value', () => {
      expect(recommendationResponse.getValue()).toBe('some-value');
    });
  });

  describe('#getReason', () => {
    it('should return reason', () => {
      expect(recommendationResponse.getReason()).toBe('some-reason');
    });
  });

  describe('#getRecoverySuggestion', () => {
    it('should return recovery suggestion', () => {
      expect(recommendationResponse.getRecoverySuggestion()).toBe(
        'some-suggestion',
      );
    });
  });
});
