import { beforeEach, describe, expect, it } from 'vitest';
import CustomAccountWatchlistCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/custom.account.watchlist.ca.search.config.response.js';
import ExactMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/exact.matching.strategy.response.js';
import FuzzyMatchingStrategyResponse from '../../../../src/idv_service/session/retrieve/fuzzy.matching.strategy.response.js';
import SearchProfileSourcesResponse from '../../../../src/idv_service/session/retrieve/search.profile.sources.response.js';
import TypeListSourcesResponse from '../../../../src/idv_service/session/retrieve/type.list.sources.response.js';
import WatchlistAdvancedCaSearchConfigResponse from '../../../../src/idv_service/session/retrieve/watchlist.advanced.ca.search.config.response.js';

describe('CustomAccountWatchlistCaSearchConfigResponse', () => {
  it('is a class that extends WatchlistAdvancedCaSearchConfigResponse', () => {
    expect(
      CustomAccountWatchlistCaSearchConfigResponse.prototype,
    ).toBeInstanceOf(WatchlistAdvancedCaSearchConfigResponse);
  });
  describe('given an instance of the class', () => {
    let customAccountWatchlistCaSearchConfigResponse;

    const minimumResponseBody = {
      type: 'WITH_CUSTOM_ACCOUNT',
      remove_deceased: true,
      share_url: true,
      api_key: 'an-api-key',
      monitoring: true,
      tags: {},
      client_ref: 'an-client-ref',
    };

    describe('with the minimum response body', () => {
      beforeEach(() => {
        customAccountWatchlistCaSearchConfigResponse =
          new CustomAccountWatchlistCaSearchConfigResponse(minimumResponseBody);
      });

      it('#getType', () => {
        expect(customAccountWatchlistCaSearchConfigResponse.getType()).toBe(
          'WITH_CUSTOM_ACCOUNT',
        );
      });

      it('#isRemoveDeceased', () => {
        expect(
          customAccountWatchlistCaSearchConfigResponse.isRemoveDeceased(),
        ).toBe(true);
      });

      it('#isShareUrl', () => {
        expect(customAccountWatchlistCaSearchConfigResponse.isShareUrl()).toBe(
          true,
        );
      });

      it('#getApiKey', () => {
        expect(customAccountWatchlistCaSearchConfigResponse.getApiKey()).toBe(
          'an-api-key',
        );
      });

      it('#isMonitoring', () => {
        expect(
          customAccountWatchlistCaSearchConfigResponse.isMonitoring(),
        ).toBe(true);
      });

      it('#getTags', () => {
        expect(
          customAccountWatchlistCaSearchConfigResponse.getTags(),
        ).toStrictEqual({});
      });

      it('#getClientRef', () => {
        expect(
          customAccountWatchlistCaSearchConfigResponse.getClientRef(),
        ).toBe('an-client-ref');
      });
    });
    describe('with non empty tags in response body', () => {
      beforeEach(() => {
        const response = {
          ...minimumResponseBody,
          tags: {
            nickname: 'Jack the Ripper',
            classification: 'dangerous',
          },
        };

        customAccountWatchlistCaSearchConfigResponse =
          new CustomAccountWatchlistCaSearchConfigResponse(response);
      });

      it('#getTags', () => {
        expect(
          customAccountWatchlistCaSearchConfigResponse.getTags(),
        ).toStrictEqual({
          nickname: 'Jack the Ripper',
          classification: 'dangerous',
        });
      });
    });
    describe('with missing tags in response body', () => {
      beforeEach(() => {
        const response = { ...minimumResponseBody };
        // biome-ignore lint/performance/noDelete: for the test
        delete response.tags;

        customAccountWatchlistCaSearchConfigResponse =
          new CustomAccountWatchlistCaSearchConfigResponse(response);
      });

      it('#getTags', () => {
        expect(customAccountWatchlistCaSearchConfigResponse.getTags()).toBe(
          undefined,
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

          customAccountWatchlistCaSearchConfigResponse =
            new CustomAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const sources =
            customAccountWatchlistCaSearchConfigResponse.getSources();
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

          customAccountWatchlistCaSearchConfigResponse =
            new CustomAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const sources =
            customAccountWatchlistCaSearchConfigResponse.getSources();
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

          customAccountWatchlistCaSearchConfigResponse =
            new CustomAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const matchingStrategy =
            customAccountWatchlistCaSearchConfigResponse.getMatchingStrategy();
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

          customAccountWatchlistCaSearchConfigResponse =
            new CustomAccountWatchlistCaSearchConfigResponse(response);
        });

        it('#getSources', () => {
          const matchingStrategy =
            customAccountWatchlistCaSearchConfigResponse.getMatchingStrategy();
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
