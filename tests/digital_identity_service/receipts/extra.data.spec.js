import { describe, expect, it } from 'vitest';
import AttributeIssuanceDetails from '../../../src/data_type/attribute.issuance.details.js';
import ExtraData from '../../../src/digital_identity_service/receipts/extra.data.js';

describe('ExtraData', () => {
  describe('#getAttributeIssuanceDetails', () => {
    it('should return the first attribute issuance details', () => {
      const dataEntries = [
        new AttributeIssuanceDetails('someFirstToken'),
        new AttributeIssuanceDetails('someSecondToken'),
      ];

      const extraData = new ExtraData(dataEntries);

      const attributeIssuanceDetails = extraData.getAttributeIssuanceDetails();
      expect(attributeIssuanceDetails.getToken()).toEqual('someFirstToken');
    });

    it('should return undefined when there are no ThirdPartyAttributes', () => {
      const extraData = new ExtraData([]);

      const attributeIssuanceDetails = extraData.getAttributeIssuanceDetails();
      expect(attributeIssuanceDetails).toBe(undefined);
    });
  });
});
