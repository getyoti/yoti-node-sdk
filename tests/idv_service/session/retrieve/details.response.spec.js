import { beforeEach, describe, expect, it } from 'vitest';
import DetailsResponse from '../../../../src/idv_service/session/retrieve/details.response.js';

describe('DetailsResponse', () => {
  let detailsResponse;

  beforeEach(() => {
    detailsResponse = new DetailsResponse({
      name: 'some-name',
      value: 'some-value',
    });
  });

  describe('#getName', () => {
    it('should return name', () => {
      expect(detailsResponse.getName()).toBe('some-name');
    });
  });

  describe('#getResult', () => {
    it('should return result', () => {
      expect(detailsResponse.getValue()).toBe('some-value');
    });
  });
});
