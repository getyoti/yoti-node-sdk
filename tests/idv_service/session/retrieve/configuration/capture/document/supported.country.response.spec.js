import { beforeEach, describe, expect, it } from 'vitest';
import SupportedCountryResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/document/supported.country.response.js';
import SupportedDocumentResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/document/supported.document.response.js';

describe('SupportedCountryResponse', () => {
  let supportedCountryResponse;

  beforeEach(() => {
    supportedCountryResponse = new SupportedCountryResponse({
      code: 'GBR',
      supported_documents: [
        {
          type: 'DRIVING_LICENCE',
        },
        {
          type: 'PASSPORT',
        },
      ],
    });
  });

  describe('#getCode', () => {
    it('should return code', () => {
      expect(supportedCountryResponse.getCode()).toBe('GBR');
    });
  });

  describe('#getSupportedDocuments', () => {
    it('should return requested tasks', () => {
      expect(supportedCountryResponse.getSupportedDocuments()).toHaveLength(2);

      const [firstResponse, secondResponse] =
        supportedCountryResponse.getSupportedDocuments();

      expect(firstResponse).toBeInstanceOf(SupportedDocumentResponse);
      expect(firstResponse.getType()).toBe('DRIVING_LICENCE');

      expect(secondResponse).toBeInstanceOf(SupportedDocumentResponse);
      expect(secondResponse.getType()).toBe('PASSPORT');
    });
  });
});
