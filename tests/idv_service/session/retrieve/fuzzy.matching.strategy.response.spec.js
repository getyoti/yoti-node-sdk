import { beforeEach, describe, expect, it } from 'vitest';
import CaMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/ca.matching.strategy.response.js';
import FuzzyMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/fuzzy.matching.strategy.response.js';

describe('FuzzyMatchingStrategyResponse', () => {
  it('is a class that extends CaMatchingStrategyResponse', () => {
    expect(FuzzyMatchingStrategyResponse.prototype).toBeInstanceOf(
      CaMatchingStrategyResponse,
    );
  });
  describe('given an instance of the class', () => {
    let fuzzyMatchingStrategyResponse;

    beforeEach(() => {
      fuzzyMatchingStrategyResponse = new FuzzyMatchingStrategyResponse({
        type: 'FUZZY',
        fuzziness: 0.78,
      });
    });

    it('#getType', () => {
      expect(fuzzyMatchingStrategyResponse.getType()).toBe('FUZZY');
    });

    it('#getFuzziness', () => {
      expect(fuzzyMatchingStrategyResponse.getFuzziness()).toBe(0.78);
    });
  });
});
