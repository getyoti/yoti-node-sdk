import RequestedThirdPartyIdentityCheck from './requested.third.party.identity.check.js';
import RequestedThirdPartyIdentityConfig from './requested.third.party.identity.config.js';

/**
 * Builder to assist the creation of {@link RequestedThirdPartyIdentityCheck}.
 *
 * @class RequestedThirdPartyIdentityCheckBuilder
 */
class RequestedThirdPartyIdentityCheckBuilder {
  // biome-ignore lint/style/useThisInClassMethods: acceptable
  build() {
    return new RequestedThirdPartyIdentityCheck(
      new RequestedThirdPartyIdentityConfig(),
    );
  }
}

export default RequestedThirdPartyIdentityCheckBuilder;
