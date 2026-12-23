import Validation from '../../../../../yoti_common/validation.js';
import AdvancedIdentityProfile from './advanced.identity.profile.js';

class AdvancedIdentityProfileRequirements {
  /**
   * @param {AdvancedIdentityProfile[]} profiles
   */
  constructor(profiles) {
    Validation.isArrayOfType(profiles, AdvancedIdentityProfile, 'profiles');
    this.profiles = profiles;
  }
}

export default AdvancedIdentityProfileRequirements;
