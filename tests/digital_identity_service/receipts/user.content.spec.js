import { describe, expect, it, vi } from 'vitest';
import ExtraData from '../../../src/digital_identity_service/receipts/extra.data.js';
import UserContent from '../../../src/digital_identity_service/receipts/user.content.js';
import UserProfile from '../../../src/digital_identity_service/receipts/user.profile.js';

vi.mock('../../../src/digital_identity_service/receipts/user.profile');
vi.mock('../../../src/digital_identity_service/receipts/extra.data');
describe('UserContent', () => {
  describe('#constructing new UserContent', () => {
    it('should create an instance property UserProfile and extraData', () => {
      const attributesContent = [];
      const extraDataContent = [];

      const userContent = new UserContent(attributesContent, extraDataContent);

      expect(userContent.getProfile()).toBeInstanceOf(UserProfile);
      expect(UserProfile).toHaveBeenCalledTimes(1);
      expect(UserProfile).toHaveBeenCalledWith(attributesContent);
      expect(userContent.getExtraData()).toBeInstanceOf(ExtraData);
      expect(ExtraData).toHaveBeenCalledTimes(1);
      expect(ExtraData).toHaveBeenCalledWith(extraDataContent);
    });
  });
});
