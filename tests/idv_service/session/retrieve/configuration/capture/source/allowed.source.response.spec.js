import { describe, expect, it } from 'vitest';
import IDVConstants from '../../../../../../../src/idv_service/idv.constants.js';
import AllowedSourceResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/source/allowed.source.response.js';
import EndUserAllowedSourceResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/source/end.user.allowed.source.response.js';
import IbvAllowedSourceResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/source/ibv.allowed.source.response.js';
import RelyingBusinessAllowedSourceResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/source/relying.business.allowed.source.response.js';
import UnknownAllowedSourceResponse from '../../../../../../../src/idv_service/session/retrieve/configuration/capture/source/unknown.allowed.source.response.js';

describe('AllowedSourceResponse', () => {
  describe('is an abstract class', () => {
    it('should not be instantiable', () => {
      expect(() => {
        const _instance = new AllowedSourceResponse();
      }).toThrow('AllowedSourceResponse can not be instantiated');
    });
  });

  it('should get the right type', () => {
    const endUserSource = new EndUserAllowedSourceResponse();
    const relyingBusinessSource = new RelyingBusinessAllowedSourceResponse();
    const ibvSource = new IbvAllowedSourceResponse();
    const unknownSource = new UnknownAllowedSourceResponse();

    expect(endUserSource.getType()).toBe(IDVConstants.END_USER);
    expect(relyingBusinessSource.getType()).toBe(IDVConstants.RELYING_BUSINESS);
    expect(ibvSource.getType()).toBe(IDVConstants.IBV);
    expect(unknownSource.getType()).toBe('');
  });
});
