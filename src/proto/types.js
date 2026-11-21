import root from './root.js';

const ATTRIBUTE_PUB = 'attrpubapi_v1';
const COMMON_PUB = 'compubapi_v1';
const SHARE_PUB = 'sharepubapi_v1';

const ANCHOR_PATH = `${ATTRIBUTE_PUB}.Anchor`;
const ATTRIBUTE_PATH = `${ATTRIBUTE_PUB}.Attribute`;
const ATTRIBUTE_LIST_PATH = `${ATTRIBUTE_PUB}.AttributeList`;
const MULTI_VALUE_PATH = `${ATTRIBUTE_PUB}.MultiValue`;

const ENCRYPTED_DATA_PATH = `${COMMON_PUB}.EncryptedData`;
const SIGNED_TIMESTAMP_PATH = `${COMMON_PUB}.SignedTimestamp`;

const DATA_ENTRY_PATH = `${SHARE_PUB}.DataEntry`;
const EXTRA_DATA_PATH = `${SHARE_PUB}.ExtraData`;
const THIRD_PARTY_ATTRIBUTE_PATH = `${SHARE_PUB}.ThirdPartyAttribute`;

export const Anchor = root.lookupType(ANCHOR_PATH);
export const Attribute = root.lookupType(ATTRIBUTE_PATH);
export const AttributeList = root.lookupType(ATTRIBUTE_LIST_PATH);
export const MultiValue = root.lookupType(MULTI_VALUE_PATH);
export const EncryptedData = root.lookupType(ENCRYPTED_DATA_PATH);
export const DataEntry = root.lookupType(DATA_ENTRY_PATH);
export const ExtraData = root.lookupType(EXTRA_DATA_PATH);
export const ThirdPartyAttribute = root.lookupType(THIRD_PARTY_ATTRIBUTE_PATH);
export const SignedTimestamp = root.lookupType(SIGNED_TIMESTAMP_PATH);

export default {
  Anchor,
  Attribute,
  AttributeList,
  MultiValue,
  EncryptedData,
  DataEntry,
  ExtraData,
  ThirdPartyAttribute,
  SignedTimestamp,
};
