import { describe, expect, it } from 'vitest';
import WatchlistSearchConfigResponse from '../../../../src/idv_service/session/retrieve/watchlist.search.config.response.js';

describe('WatchlistSearchConfigResponse', () => {
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new WatchlistSearchConfigResponse();
      }).toThrow('WatchlistSearchConfigResponse can not be instantiated');
    });
  });
});
