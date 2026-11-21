import { describe, expect, it } from 'vitest';
import ReportResponse from '../../../../src/idv_service/session/retrieve/report.response.js';
import WatchlistReportResponse from '../../../../src/idv_service/session/retrieve/watchlist.report.response.js';

describe('WatchlistReportResponse', () => {
  it('is class that extends ReportResponse', () => {
    expect(WatchlistReportResponse.prototype).toBeInstanceOf(ReportResponse);
  });

  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new WatchlistReportResponse();
      }).toThrow('WatchlistReportResponse can not be instantiated');
    });
  });
});
