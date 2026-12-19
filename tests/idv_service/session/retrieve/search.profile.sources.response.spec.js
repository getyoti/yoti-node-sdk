import { beforeEach, describe, expect, it } from 'vitest';
import CaSourcesResponse from '../../../../src/idv_service/session/retrieve/ca.sources.response.js';
import SearchProfileSourcesResponse from '../../../../src/idv_service/session/retrieve/search.profile.sources.response.js';

describe('SearchProfileSourcesResponse', () => {
  it('is a class that extends CaSourcesResponse', () => {
    expect(SearchProfileSourcesResponse.prototype).toBeInstanceOf(
      CaSourcesResponse,
    );
  });
  describe('given an instance of the class (exact match is true)', () => {
    let searchProfileSourcesResponse;

    beforeEach(() => {
      searchProfileSourcesResponse = new SearchProfileSourcesResponse({
        type: 'PROFILE',
        search_profile: 'some-profile',
      });
    });

    it('#getType', () => {
      expect(searchProfileSourcesResponse.getType()).toBe('PROFILE');
    });

    it('#getSearchProfile', () => {
      expect(searchProfileSourcesResponse.getSearchProfile()).toBe(
        'some-profile',
      );
    });
  });
});
