import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfileScheme from './advanced.identity.profile.scheme.js';

class AdvancedIdentityProfile {
  /**
   * @param {string} trustFramework
   * @param {AdvancedIdentityProfileScheme[]} schemes
   */
  constructor(trustFramework, schemes) {
    Validation.isString(trustFramework, 'trustFramework');
    /** @private {string} */
    this.trustFramework = trustFramework;
    Validation.isArrayOfType(schemes, AdvancedIdentityProfileScheme, 'schemes');
    /** @private {AdvancedIdentityProfileScheme[]} */
    this.schemes = schemes;
  }

  toJSON() {
    return {
      trust_framework: this.trustFramework,
      schemes: this.schemes,
    };
  }
}

export default AdvancedIdentityProfile;
