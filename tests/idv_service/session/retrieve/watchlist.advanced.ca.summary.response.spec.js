import { beforeEach, describe, expect, it } from 'vitest';
import CustomAccountWatchlistCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/custom.account.watchlist.ca.search.config.response.js';
import RawResultsResponse from '../../../../src/idv_service/session/retrieve/raw.results.response.js';
import WatchlistAdvancedCaSummaryResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.summary.response.js';
import WatchlistSummaryResponse from '../../../../src/idv_service/session/retrieve/watchlist.summary.response.js';
import YotiAccountWatchlistCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/yoti.account.watchlist.ca.search.config.response.js';

describe('WatchlistAdvancedCaSummaryResponse', () => {
  it('is a class that extends WatchlistSummaryResponse', () => {
    expect(WatchlistAdvancedCaSummaryResponse.prototype).toBeInstanceOf(
      WatchlistSummaryResponse,
    );
  });

  describe('given an instance of the class (with no searchConfig)', () => {
    let watchlistAdvancedCaSummaryResponse;
    const baseSummaryBody = {
      total_hits: 9,
      associated_country_codes: ['USA', 'GBR'],
      raw_results: {
        media: {},
      },
    };

    describe('with no searchConfig', () => {
      beforeEach(() => {
        watchlistAdvancedCaSummaryResponse =
          new WatchlistAdvancedCaSummaryResponse(baseSummaryBody);
      });

      describe('#getTotalHits', () => {
        it('should return the total hits', () => {
          expect(watchlistAdvancedCaSummaryResponse.getTotalHits()).toBe(9);
        });
      });

      describe('#getAssociatedCountryCodes', () => {
        it('should return the list of associated country codes', () => {
          expect(
            watchlistAdvancedCaSummaryResponse.getAssociatedCountryCodes(),
          ).toEqual(['USA', 'GBR']);
        });
      });

      describe('#getRawResults', () => {
        it('should return the raw results response', () => {
          expect(
            watchlistAdvancedCaSummaryResponse.getRawResults(),
          ).toBeInstanceOf(RawResultsResponse);
        });
      });
    });

    describe('with a Yoti account searchConfig', () => {
      beforeEach(() => {
        const summaryBody = {
          ...baseSummaryBody,
          search_config: {
            type: 'WITH_YOTI_ACCOUNT',
            remove_deceased: true,
            share_url: true,
          },
        };

        watchlistAdvancedCaSummaryResponse =
          new WatchlistAdvancedCaSummaryResponse(summaryBody);
      });

      describe('#getSearchConfig', () => {
        it('should return the search config response as an instance of the Yoti account searchConfig', () => {
          expect(
            watchlistAdvancedCaSummaryResponse.getSearchConfig(),
          ).toBeInstanceOf(YotiAccountWatchlistCaSearchConfigResponse);
        });
      });
    });

    describe('with a custom account searchConfig', () => {
      beforeEach(() => {
        const summaryBody = {
          ...baseSummaryBody,
          search_config: {
            type: 'WITH_CUSTOM_ACCOUNT',
            remove_deceased: true,
            share_url: true,
            api_key: 'a-key',
            monitoring: true,
            tags: {},
            client_ref: 'a-ref',
          },
        };

        watchlistAdvancedCaSummaryResponse =
          new WatchlistAdvancedCaSummaryResponse(summaryBody);
      });

      describe('#getSearchConfig', () => {
        it('should return the search config response as an instance of the custom account searchConfig', () => {
          expect(
            watchlistAdvancedCaSummaryResponse.getSearchConfig(),
          ).toBeInstanceOf(CustomAccountWatchlistCaSearchConfigResponse);
        });
      });
    });
  });
});
