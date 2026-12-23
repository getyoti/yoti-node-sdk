import BaseContent from './base.content.js';
import UserProfile from './user.profile.js';

class UserContent extends BaseContent {
  /**
   * @param {{ [k: string]: any }[]} attributes
   * @param {{ [k: string]: any }[]} extraData
   */
  constructor(attributes = [], extraData = []) {
    super(extraData);
    /** @private */
    this.profile = new UserProfile(attributes);
  }

  /**
   * Get the user profile
   * @returns {UserProfile}
   */
  getProfile() {
    return this.profile;
  }
}

export default UserContent;
