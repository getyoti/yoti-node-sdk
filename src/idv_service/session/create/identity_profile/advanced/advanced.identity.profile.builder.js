import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfile from './advanced.identity.profile.js';
import AdvancedIdentityProfileScheme from './advanced.identity.profile.scheme.js';

class AdvancedIdentityProfileBuilder {
  constructor() {
    /** @private {AdvancedIdentityProfileScheme[]} */
    this.schemes = [];
  }

  /**
   * @param {string} trustFramework
   * @returns {AdvancedIdentityProfileBuilder}
   */
  withTrustFramework(trustFramework) {
    Validation.isString(trustFramework, 'trustFramework');
    /** @private {string} */
    this.trustFramework = trustFramework;
    return this;
  }

  /**
   * @param {AdvancedIdentityProfileScheme} scheme
   * @returns {AdvancedIdentityProfileBuilder}
   */
  withScheme(scheme) {
    Validation.instanceOf(scheme, AdvancedIdentityProfileScheme, 'scheme');
    this.schemes.push(scheme);
    return this;
  }

  /**
   * @returns {AdvancedIdentityProfile}
   */
  build() {
    return new AdvancedIdentityProfile(this.trustFramework, this.schemes);
  }
}

export default AdvancedIdentityProfileBuilder;
