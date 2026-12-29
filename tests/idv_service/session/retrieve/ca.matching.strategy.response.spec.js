import { describe, expect, it } from 'vitest';
import CaMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/ca.matching.strategy.response.js';

describe('CaMatchingStrategyResponse', () => {
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new CaMatchingStrategyResponse();
      }).toThrow('CaMatchingStrategyResponse can not be instantiated');
    });
  });
});
