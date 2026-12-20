import { beforeEach, describe, expect, it } from 'vitest';
import CheckResponse from '../../../../src/idv_service/session/retrieve/check.response.js';
import FamiliarFaceSearchCheckResponse from '../../../../src/idv_service/session/retrieve/familiar.face.search.check.response.js';
import GeneratedMedia from '../../../../src/idv_service/session/retrieve/generated.media.js';
import ReportResponse from '../../../../src/idv_service/session/retrieve/report.response.js';

describe('FamiliarFaceSearchCheckResponse', () => {
  let checkResponse;

  beforeEach(() => {
    checkResponse = new FamiliarFaceSearchCheckResponse({
      type: 'some-type',
      id: 'some-id',
      state: 'some-state',
      created: '2006-01-02T22:04:05.123Z',
      last_updated: '2006-02-02T22:04:05.123Z',
      resources_used: ['some-resource', 'some-other-resource'],
      generated_media: [{}, {}],
      report: {},
    });
  });

  it('should be instance of CheckResponse', () => {
    expect(checkResponse).toBeInstanceOf(CheckResponse);
  });

  describe('#getType', () => {
    it('should return Type', () => {
      expect(checkResponse.getType()).toBe('some-type');
    });
  });

  describe('#getId', () => {
    it('should return ID', () => {
      expect(checkResponse.getId()).toBe('some-id');
    });
  });

  describe('#getState', () => {
    it('should return state', () => {
      expect(checkResponse.getState()).toBe('some-state');
    });
  });

  describe('#getCreated', () => {
    it('should return created', () => {
      expect(checkResponse.getCreated().getMicrosecondTimestamp()).toBe(
        '2006-01-02T22:04:05.123000Z',
      );
    });
  });

  describe('#getLastUpdated', () => {
    it('should return last updated', () => {
      expect(checkResponse.getLastUpdated().getMicrosecondTimestamp()).toBe(
        '2006-02-02T22:04:05.123000Z',
      );
    });
  });

  describe('#getResourcesUsed', () => {
    it('should return list of resources', () => {
      const resources = checkResponse.getResourcesUsed();
      expect(resources).toHaveLength(2);
      expect(resources[0]).toBe('some-resource');
      expect(resources[1]).toBe('some-other-resource');
    });
  });

  describe('#getGeneratedMedia', () => {
    it('should return list of generated media', () => {
      const media = checkResponse.getGeneratedMedia();
      expect(media).toHaveLength(2);
      expect(media[0]).toBeInstanceOf(GeneratedMedia);
      expect(media[1]).toBeInstanceOf(GeneratedMedia);
    });
  });

  describe('#getReport', () => {
    it('should return report', () => {
      const report = checkResponse.getReport();
      expect(report).toBeInstanceOf(ReportResponse);
    });
  });
});
