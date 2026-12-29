import { describe, expect, it } from 'vitest';
import ProfileCheckResponse from '../../../../src/idv_service/session/retrieve/profile.check.response.js';
import WatchlistCheckResponse from '../../../../src/idv_service/session/retrieve/watchlist.check.response.js';

describe('WatchlistCheckResponse', () => {
  it('is class that extends ReportResponse', () => {
    expect(WatchlistCheckResponse.prototype).toBeInstanceOf(
      ProfileCheckResponse,
    );
  });

  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new WatchlistCheckResponse();
      }).toThrow('WatchlistCheckResponse can not be instantiated');
    });
  });
});
