import { describe, expect, it } from 'vitest';

import SingleTokenStrategy from '../../src/auth/single.token.strategy.js';

describe('SingleTokenStrategy', () => {
  describe('constructor', () => {
    it('should throw if token is not a string', () => {
      expect(() => new SingleTokenStrategy(123)).toThrow(TypeError);
    });

    it('should throw if token is undefined', () => {
      expect(() => new SingleTokenStrategy()).toThrow(TypeError);
    });

    it('should accept a valid string token', () => {
      expect(() => new SingleTokenStrategy('some-token')).not.toThrow();
    });
  });

  describe('#createAuthHeaders', () => {
    it('should return Authorization Bearer header', () => {
      const strategy = new SingleTokenStrategy('my-access-token');
      const headers = strategy.createAuthHeaders();

      expect(headers).toEqual({
        Authorization: 'Bearer my-access-token',
      });
    });
  });

  describe('#createQueryParams', () => {
    it('should return empty object', () => {
      const strategy = new SingleTokenStrategy('my-access-token');
      const params = strategy.createQueryParams();

      expect(params).toEqual({});
    });
  });
});
