import { describe, expect, it } from 'vitest';
import CaSourcesResponse from '../../../../src/idv_service/session/retrieve/ca.sources.response.js';

describe('CaSourcesResponse', () => {
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new CaSourcesResponse();
      }).toThrow('CaSourcesResponse can not be instantiated');
    });
  });
});
