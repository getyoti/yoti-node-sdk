import { beforeEach, describe, expect, it } from 'vitest';
import BreakdownResponse from '../../../../src/idv_service/session/retrieve/breakdown.response.js';
import DetailsResponse from '../../../../src/idv_service/session/retrieve/details.response.js';

describe('BreakdownResponse', () => {
  let breakdownResponse;

  beforeEach(() => {
    breakdownResponse = new BreakdownResponse({
      sub_check: 'some-sub-check',
      result: 'some-result',
      details: [{}],
      process: 'AUTOMATED',
    });
  });

  describe('#getSubCheck', () => {
    it('should return sub check', () => {
      expect(breakdownResponse.getSubCheck()).toBe('some-sub-check');
    });
  });

  describe('#getResult', () => {
    it('should return result', () => {
      expect(breakdownResponse.getResult()).toBe('some-result');
    });
  });

  describe('#getProcess', () => {
    it('should return process', () => {
      expect(breakdownResponse.getProcess()).toBe('AUTOMATED');
    });
  });

  describe('#getDetails', () => {
    describe('when details are available', () => {
      it('should return array of details', () => {
        const details = breakdownResponse.getDetails();
        expect(details).toHaveLength(1);
        expect(details[0]).toBeInstanceOf(DetailsResponse);
      });
    });
    describe('when details are not available', () => {
      it('should return an empty array', () => {
        breakdownResponse = new BreakdownResponse({});
        const details = breakdownResponse.getDetails();
        expect(details).toBeInstanceOf(Array);
        expect(details).toHaveLength(0);
      });
    });
  });
});
