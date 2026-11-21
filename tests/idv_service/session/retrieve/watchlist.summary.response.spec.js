import { describe, expect, it } from 'vitest';
import WatchlistSummaryResponse from '../../../../src/idv_service/session/retrieve/watchlist.summary.response.js';

describe('WatchlistSummaryResponse', () => {
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new WatchlistSummaryResponse();
      }).toThrow('WatchlistSummaryResponse can not be instantiated');
    });
  });
});
