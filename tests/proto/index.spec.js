import { beforeEach, describe, expect, it } from 'vitest';
import { Messages, Types } from '../../src/proto/index.js';

describe('the proto', () => {
  describe('has loaded protobuf definition', () => {
    it('should expose them as "Types"', () => {
      expect(Types.Anchor).toBeDefined();
      expect(Types.Attribute).toBeDefined();
      expect(Types.AttributeList).toBeDefined();
      expect(Types.MultiValue).toBeDefined();
      expect(Types.EncryptedData).toBeDefined();
      expect(Types.DataEntry).toBeDefined();
      expect(Types.ExtraData).toBeDefined();
      expect(Types.ThirdPartyAttribute).toBeDefined();
      expect(Types.SignedTimestamp).toBeDefined();
    });
  });

  describe('has prepared sugar syntax method to use type as "messages"', () => {
    function stringAttributeValueToBuffer(value) {
      return Buffer.from(value, 'utf8');
    }

    describe('#decodeAttributeList()', () => {
      describe('extracts and returns an object with property "attributes"', () => {
        let rawAttributesList;
        let decodedAttrList;

        beforeEach(() => {
          rawAttributesList = [
            {
              name: 'name',
              value: stringAttributeValueToBuffer('Bob'),
              contentType: 1,
            },
            {
              name: 'gender',
              value: stringAttributeValueToBuffer('male'),
              contentType: 1,
            },
          ];
          const encodedAttrList =
            Messages.AttributeList.encodeAttributeList(rawAttributesList);
          decodedAttrList =
            Messages.AttributeList.decodeAttributeList(encodedAttrList);
        });

        it('should be the first attribute', () => {
          expect(decodedAttrList).toHaveProperty('attributes');
          expect(decodedAttrList.attributes).toHaveLength(2);
          const attributeToCheck = decodedAttrList.attributes[0];
          expect(attributeToCheck.$type).toBe(Types.Attribute);
        });
      });
    });
  });
});
