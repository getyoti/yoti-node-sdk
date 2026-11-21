import { describe, expect, it, vi } from 'vitest';
import ApplicationContent from '../../../src/digital_identity_service/receipts/application.content.js';
import ApplicationProfile from '../../../src/digital_identity_service/receipts/application.profile.js';
import ExtraData from '../../../src/digital_identity_service/receipts/extra.data.js';

vi.mock('../../../src/digital_identity_service/receipts/application.profile');
vi.mock('../../../src/digital_identity_service/receipts/extra.data');
describe('ApplicationContent', () => {
  describe('#constructing new ApplicationContent', () => {
    it('should create an instance property applicationProfile and extraData', () => {
      const attributesContent = [];
      const extraDataContent = [];

      const applicationContent = new ApplicationContent(
        attributesContent,
        extraDataContent,
      );

      expect(applicationContent.getProfile()).toBeInstanceOf(
        ApplicationProfile,
      );
      expect(ApplicationProfile).toHaveBeenCalledTimes(1);
      expect(ApplicationProfile).toHaveBeenCalledWith(attributesContent);
      expect(applicationContent.getExtraData()).toBeInstanceOf(ExtraData);
      expect(ExtraData).toHaveBeenCalledTimes(1);
      expect(ExtraData).toHaveBeenCalledWith(extraDataContent);
    });
  });
});
