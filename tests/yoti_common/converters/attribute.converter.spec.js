import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import ImageJpeg from '../../../src/data_type/image.jpeg.js';
import ImagePng from '../../../src/data_type/image.png.js';
import MultiValue from '../../../src/data_type/multi.value.js';
import { Types } from '../../../src/proto/index.js';
import Constants from '../../../src/yoti_common/constants.js';
import { AttributeConverter } from '../../../src/yoti_common/converters/attribute.converter.js';

const sampleMultiValueAttribute = fs.readFileSync(
  './tests/sample-data/fixtures/attributes/multi-value.txt',
  'utf8',
);

const CONTENT_TYPE_UNDEFINED = 0;
const CONTENT_TYPE_STRING = 1;
const CONTENT_TYPE_JPEG = 2;
const CONTENT_TYPE_DATE = 3;
const CONTENT_TYPE_PNG = 4;
const CONTENT_TYPE_JSON = 5;
const CONTENT_TYPE_MULTI_VALUE = 6;
const CONTENT_TYPE_INT = 7;

/**
 * Converts and return the sample proto MultiValue attribute.
 *
 * @returns {MultiValue}
 */
const convertSampleMultiValue = () => {
  const protoAttribute = Types.Attribute.decode(
    Buffer.from(sampleMultiValueAttribute, 'base64'),
  );

  return AttributeConverter.convertValueBasedOnContentType(
    protoAttribute.value,
    CONTENT_TYPE_MULTI_VALUE,
  );
};

/**
 * Creates a test MultiValue Value.
 *
 * @param {Number} contentType
 * @param {String} value
 */
const createTestMultiValueValue = (contentType, value) => {
  const multiValueValue = Types.MultiValue.Value;

  const encoded = multiValueValue
    .encode({
      contentType,
      data: Buffer.from(value, 'utf8'),
    })
    .finish();

  return multiValueValue.decode(encoded);
};

/**
 * Creates a test MultiValue attribute.
 *
 * @returns {Uint8Array}
 */
const createTestMultiValue = (multiValueItems) => {
  const nestedProtoMultiValue =
    Types.MultiValue.encode(multiValueItems).finish();

  // Add a nested MultiValue attribute.
  multiValueItems.values.push({
    contentType: CONTENT_TYPE_MULTI_VALUE,
    data: nestedProtoMultiValue,
  });

  return Types.MultiValue.encode(multiValueItems).finish();
};

/**
 * Array of non-string content types.
 */
const nonStringContentTypes = [
  CONTENT_TYPE_JPEG,
  CONTENT_TYPE_DATE,
  CONTENT_TYPE_PNG,
  CONTENT_TYPE_JSON,
  CONTENT_TYPE_MULTI_VALUE,
  CONTENT_TYPE_INT,
];

/**
 * Creates a test attribute.
 *
 * @param {Number} contentType
 * @param {String} value
 */
const createTestAttribute = (contentType, value) => {
  const encoded = Types.Attribute.encode({
    contentType,
    value: Buffer.from(value, 'utf8'),
  }).finish();

  return Types.Attribute.decode(encoded);
};

/**
 * Asserts that provided image is expected.
 *
 * @param {Image} image
 * @param {String} mimeType
 * @param {String} base64Last10
 */
const assertIsExpectedImage = (image, mimeType, base64Last10) => {
  expect(image).toBeInstanceOf(ImageJpeg);
  expect(image.getMimeType()).toBe(mimeType);
  const base64String = image.getBase64Content();
  expect(base64String.substr(base64String.length - 10)).toBe(base64Last10);
};

describe('AttributeConverter', () => {
  describe('#convertValueBasedOnContentType', () => {
    it('should return multi value object', () => {
      const multiValue = convertSampleMultiValue();
      expect(multiValue.getItems()).toHaveLength(2);
      expect(multiValue).toBeInstanceOf(MultiValue);
      assertIsExpectedImage(
        multiValue.getItems()[0],
        'image/jpeg',
        'vWgD//2Q==',
      );
      assertIsExpectedImage(
        multiValue.getItems()[1],
        'image/jpeg',
        '38TVEH/9k=',
      );
    });
    it('should include all content types for multi value', () => {
      const multiValue = AttributeConverter.convertValueBasedOnContentType(
        createTestMultiValue({
          values: [
            createTestMultiValueValue(CONTENT_TYPE_JPEG, 'image_1'),
            createTestMultiValueValue(CONTENT_TYPE_PNG, 'image_2'),
            createTestMultiValueValue(CONTENT_TYPE_STRING, 'string 1'),
          ],
        }),
        CONTENT_TYPE_MULTI_VALUE,
      );
      // Check top-level items.
      const items = multiValue.getItems();
      expect(items[0]).toBeInstanceOf(ImageJpeg);
      expect(items[1]).toBeInstanceOf(ImagePng);
      expect(items[2]).toBe('string 1');
      expect(items[3]).toBeInstanceOf(MultiValue);

      // Check nested MultiValue.
      const nestedItems = items[3].getItems();
      expect(nestedItems[0]).toBeInstanceOf(ImageJpeg);
      expect(nestedItems[1]).toBeInstanceOf(ImagePng);
      expect(nestedItems[2]).toBe('string 1');
    });
    it('should return empty string values', () => {
      const protoAttr = createTestAttribute(CONTENT_TYPE_STRING, '');
      const value = AttributeConverter.convertValueBasedOnContentType(
        protoAttr.value,
        CONTENT_TYPE_STRING,
      );
      expect(value).toBe('');
    });
    it('should return UTF-8 encoded strings', () => {
      const protoAttr = createTestAttribute(CONTENT_TYPE_STRING, 'test string');
      const value = AttributeConverter.convertValueBasedOnContentType(
        protoAttr.value,
        CONTENT_TYPE_STRING,
      );
      expect(value).toBe('test string');
    });
    it('should return UTF-8 encoded strings for undefined content type', () => {
      const protoAttr = createTestAttribute(
        CONTENT_TYPE_UNDEFINED,
        'test undefined string',
      );
      const value = AttributeConverter.convertValueBasedOnContentType(
        protoAttr.value,
        CONTENT_TYPE_UNDEFINED,
      );
      expect(value).toBe('test undefined string');
    });
    it('should return UTF-8 encoded strings for unknown content types', () => {
      const protoAttr = createTestAttribute(100, 'test unknown string');
      const value = AttributeConverter.convertValueBasedOnContentType(
        protoAttr.value,
        100,
      );
      expect(value).toBe('test unknown string');
    });
    it('should return an object as representation of a JSON type', () => {
      const jsonSample = { some: 'json', with: { nested: [1, 2, 3] } };
      const protoAttr = createTestAttribute(
        CONTENT_TYPE_JSON,
        JSON.stringify(jsonSample),
      );
      const value = AttributeConverter.convertValueBasedOnContentType(
        protoAttr.value,
        CONTENT_TYPE_JSON,
      );
      expect(value).toStrictEqual(jsonSample);
    });
    it('should not allow empty non-string values', () => {
      nonStringContentTypes.forEach((contentType) => {
        const protoAttr = createTestAttribute(contentType, '');
        let errMessage = null;
        try {
          AttributeConverter.convertValueBasedOnContentType(
            protoAttr.value,
            contentType,
          );
        } catch (err) {
          errMessage = err.message;
        }
        expect(errMessage).toBe(
          'Warning: value is NULL',
          `Content Type: ${contentType}`,
        );
      });
    });
    it('should return integer values', () => {
      const integers = [0, 1, 123, -10, -1];
      integers.forEach((integer) => {
        const protoAttr = createTestAttribute(
          CONTENT_TYPE_INT,
          integer.toString(10),
        );
        const value = AttributeConverter.convertValueBasedOnContentType(
          protoAttr.value,
          CONTENT_TYPE_INT,
        );
        expect(value).toBe(integer);
      });
    });
    it('should allow empty string MultiValue values', () => {
      const multiValue = AttributeConverter.convertValueBasedOnContentType(
        createTestMultiValue({
          values: [
            createTestMultiValueValue(CONTENT_TYPE_STRING, ''),
            createTestMultiValueValue(CONTENT_TYPE_PNG, 'image_2'),
          ],
        }),
        CONTENT_TYPE_MULTI_VALUE,
      );
      expect(multiValue.getItems()[0]).toBe('');
      expect(multiValue.getItems()[1]).toBeInstanceOf(ImagePng);
    });
    it('should not allow empty non-string MultiValue values', () => {
      nonStringContentTypes.forEach((contentType) => {
        let errMessage = null;
        try {
          AttributeConverter.convertValueBasedOnContentType(
            createTestMultiValue({
              values: [
                createTestMultiValueValue(contentType, ''),
                createTestMultiValueValue(CONTENT_TYPE_PNG, 'image_2'),
              ],
            }),
            CONTENT_TYPE_MULTI_VALUE,
          );
        } catch (err) {
          errMessage = err.message;
        }
        expect(errMessage).toBe(
          'Warning: value is NULL',
          `Content Type: ${contentType}`,
        );
      });
    });
    it('should return Date values', () => {
      const converted = AttributeConverter.convertValueBasedOnContentType(
        '1979-01-01',
        CONTENT_TYPE_DATE,
      );
      const expectedYear = 1979;
      const expectedMonth = 0;
      const expectedDay = 1;
      expect(converted).toBeInstanceOf(Date);
      expect(converted.getFullYear()).toBe(expectedYear);
      expect(converted.getMonth()).toBe(expectedMonth);
      expect(converted.getDay()).toBe(expectedDay);
    });
  });
  describe('#convertValueBasedOnAttributeName', () => {
    it('should return array of image objects', () => {
      const documentImages =
        AttributeConverter.convertValueBasedOnAttributeName(
          convertSampleMultiValue(),
          Constants.ATTR_DOCUMENT_IMAGES,
        );

      expect(documentImages).toHaveLength(2);
      documentImages.forEach((item) => {
        expect(item).toBeInstanceOf(ImageJpeg);
        expect(item.getMimeType()).toBe('image/jpeg');
      });
    });
  });
  describe('#convertValueBasedOnAttributeName (failure case)', () => {
    it('should fail when list of images could not be decoded', () => {
      let exceptionMessage = null;
      let documentImages = null;
      try {
        documentImages = AttributeConverter.convertValueBasedOnAttributeName(
          {},
          Constants.ATTR_DOCUMENT_IMAGES,
        );
      } catch (err) {
        exceptionMessage = err.message;
      }

      expect(exceptionMessage).toBe('Document Images could not be decoded');
      expect(documentImages).toBe(null);
    });
  });
  describe('Document Images', () => {
    it('should be immutable', () => {
      const documentImages =
        AttributeConverter.convertValueBasedOnAttributeName(
          convertSampleMultiValue(),
          Constants.ATTR_DOCUMENT_IMAGES,
        );
      // Attempt to change a document image.
      expect(() => {
        documentImages[0] = 'not allowed';
      }).toThrow();

      expect(documentImages).toHaveLength(2);
      expect(documentImages[0]).toBeInstanceOf(ImageJpeg);
      expect(documentImages[0].getMimeType()).toBe('image/jpeg');
    });
  });
});
