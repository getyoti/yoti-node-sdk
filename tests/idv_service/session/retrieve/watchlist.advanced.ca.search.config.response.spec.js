import { describe, expect, it } from 'vitest';
import WatchlistAdvancedCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.search.config.response.js';
import WatchlistSearchConfigResponse from '../../../../src/idv_service/session/retrieve/watchlist.search.config.response.js';

describe('WatchlistAdvancedCaSearchConfigResponse', () => {
  it('is a class that extends WatchlistSearchConfigResponse', () => {
    expect(WatchlistAdvancedCaSearchConfigResponse.prototype).toBeInstanceOf(
      WatchlistSearchConfigResponse,
    );
  });
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new WatchlistAdvancedCaSearchConfigResponse();
      }).toThrow(
        'WatchlistAdvancedCaSearchConfigResponse can not be instantiated',
      );
    });
  });
});
