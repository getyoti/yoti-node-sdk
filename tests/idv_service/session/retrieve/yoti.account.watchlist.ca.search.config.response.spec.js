import { beforeEach, describe, expect, it } from 'vitest';
import ExactMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/exact.matching.strategy.response.js';
import FuzzyMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/fuzzy.matching.strategy.response.js';
import SearchProfileSourcesResponse from '../../../../src/idv_service/session/retrieve/search.profile.sources.response.js';
import TypeListSourcesResponse from '../../../../src/idv_service/session/retrieve/type.list.sources.response.js';
import WatchlistAdvancedCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.search.config.response.js';
import YotiAccountWatchlistCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/yoti.account.watchlist.ca.search.config.response.js';

describe('YotiAccountWatchlistCaSearchConfigResponse', () => {
  it('is a class that extends WatchlistAdvancedCaSearchConfigResponse', () => {
    expect(YotiAccountWatchlistCaSearchConfigResponse.prototype).toBeInstanceOf(
      WatchlistAdvancedCaSearchConfigResponse,
    );
  });
  describe('given an instance of the class', () => {
    let yotiAccountWatchlistCaSearchConfigResponse;

    const minimumResponseBody = {
      type: 'WITH_YOTI_ACCOUNT',
      remove_deceased: true,
      share_url: true,
    };

    describe('with the minimum response body', () => {
      beforeEach(() => {
        yotiAccountWatchlistCaSearchConfigResponse =
          new YotiAccountWatchlistCaSearchConfigResponse(minimumResponseBody);
      });

      it('#getType', () => {
        expect(yotiAccountWatchlistCaSearchConfigResponse.getType()).toBe(
          'WITH_YOTI_ACCOUNT',
        );
      });

      it('#isRemoveDeceased', () => {
        expect(
          yotiAccountWatchlistCaSearchConfigResponse.isRemoveDeceased(),
        ).toBe(true);
      });

      it('#isShareUrl', () => {
        expect(yotiAccountWatchlistCaSearchConfigResponse.isShareUrl()).toBe(
          true,
        );
      });
    });
    describe('with sources in response body', () => {
      describe('of type PROFILE', () => {
        beforeEach(() => {
          const response = {
            ...minimumResponseBody,
            sources: {
              type: 'PROFILE',
              search_profile: 'the-profile-being-search-for',
            },
          };

          yotiAccountWatchlistCaSearchConfigResponse =
            new YotiAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const sources =
            yotiAccountWatchlistCaSearchConfigResponse.getSources();
          expect(sources).toBeInstanceOf(SearchProfileSourcesResponse);
          expect(sources.getType()).toBe('PROFILE');
          expect(sources.getSearchProfile()).toBe(
            'the-profile-being-search-for',
          );
        });
      });
      describe('of type TYPE_LIST', () => {
        beforeEach(() => {
          const response = {
            ...minimumResponseBody,
            sources: {
              type: 'TYPE_LIST',
              types: ['type1', 'type2'],
            },
          };

          yotiAccountWatchlistCaSearchConfigResponse =
            new YotiAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const sources =
            yotiAccountWatchlistCaSearchConfigResponse.getSources();
          expect(sources).toBeInstanceOf(TypeListSourcesResponse);
          expect(sources.getType()).toBe('TYPE_LIST');
          expect(sources.getTypes()).toStrictEqual(['type1', 'type2']);
        });
      });
    });
    describe('with matching strategy in response body', () => {
      describe('of type EXACT', () => {
        beforeEach(() => {
          const response = {
            ...minimumResponseBody,
            matching_strategy: {
              type: 'EXACT',
              exact_match: true,
            },
          };

          yotiAccountWatchlistCaSearchConfigResponse =
            new YotiAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const matchingStrategy =
            yotiAccountWatchlistCaSearchConfigResponse.getMatchingStrategy();
          expect(matchingStrategy).toBeInstanceOf(
            ExactMatchingStrategyResponse,
          );
          expect(matchingStrategy.getType()).toBe('EXACT');
          expect(matchingStrategy.isExactMatch()).toBe(true);
        });
      });
      describe('of type FUZZY', () => {
        beforeEach(() => {
          const response = {
            ...minimumResponseBody,
            matching_strategy: {
              type: 'FUZZY',
              fuzziness: 0.88,
            },
          };

          yotiAccountWatchlistCaSearchConfigResponse =
            new YotiAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const matchingStrategy =
            yotiAccountWatchlistCaSearchConfigResponse.getMatchingStrategy();
          expect(matchingStrategy).toBeInstanceOf(
            FuzzyMatchingStrategyResponse,
          );
          expect(matchingStrategy.getType()).toBe('FUZZY');
          expect(matchingStrategy.getFuzziness()).toBe(0.88);
        });
      });
    });
  });
});
