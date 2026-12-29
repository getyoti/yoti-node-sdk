import { beforeEach, describe, expect, it } from 'vitest';
import CaMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/ca.matching.strategy.response.js';
import ExactMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/exact.matching.strategy.response.js';

describe('ExactMatchingStrategyResponse', () => {
  it('is a class that extends CaMatchingStrategyResponse', () => {
    expect(ExactMatchingStrategyResponse.prototype).toBeInstanceOf(
      CaMatchingStrategyResponse,
    );
  });
  describe('given an instance of the class (exact match is true)', () => {
    let exactMatchingStrategyResponse;

    beforeEach(() => {
      exactMatchingStrategyResponse = new ExactMatchingStrategyResponse({
        type: 'EXACT',
        exact_match: true,
      });
    });

    it('#getType', () => {
      expect(exactMatchingStrategyResponse.getType()).toBe('EXACT');
    });

    it('#getFuzziness', () => {
      expect(exactMatchingStrategyResponse.isExactMatch()).toBe(true);
    });
  });
  describe('given an instance of the class (exact match is false)', () => {
    let exactMatchingStrategyResponse;

    beforeEach(() => {
      exactMatchingStrategyResponse = new ExactMatchingStrategyResponse({
        type: 'EXACT',
        exact_match: false,
      });
    });

    it('#getType', () => {
      expect(exactMatchingStrategyResponse.getType()).toBe('EXACT');
    });

    it('#getFuzziness', () => {
      expect(exactMatchingStrategyResponse.isExactMatch()).toBe(false);
    });
  });
});
