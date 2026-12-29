export { default as attributeList } from './proto.attribute.list.js';
export { default as encryptedData } from './proto.common.encrypted-data.js';
export { default as multiValue } from './proto.multi.value.js';
export { default as extraData } from './proto.share.extra-data.js';
export { default as thirdPartyAttribute } from './proto.share.third-party-attribute.js';
export { default as signedTimestamp } from './proto.signed.timestamp.js';

import AttributeList from './proto.attribute.list.js';
import EncryptedData from './proto.common.encrypted-data.js';
import MultiValue from './proto.multi.value.js';
import ExtraData from './proto.share.extra-data.js';
import ThirdPartyAttribute from './proto.share.third-party-attribute.js';
import SignedTimestamp from './proto.signed.timestamp.js';

export default {
  AttributeList,
  EncryptedData,
  MultiValue,
  ExtraData,
  ThirdPartyAttribute,
  SignedTimestamp,
};
