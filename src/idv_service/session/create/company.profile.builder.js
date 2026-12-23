import Validation from '../../../yoti_common/validation.js';
import CompanyProfile from './company.profile.js';

/**
 * Builder to assist in the creation of {@link CompanyProfile}.
 *
 * @class CompanyProfileBuilder
 */
class CompanyProfileBuilder {
  /**
   * Sets the company name
   *
   * @param {string} companyName the company name
   *
   * @returns {this}
   */
  withCompanyName(companyName) {
    Validation.isString(companyName, 'companyName');
    this.companyName = companyName;
    return this;
  }

  /**
   * Builds the {@link CompanyProfile} using the values supplied to the builder
   *
   * @returns {CompanyProfile}
   */
  build() {
    return new CompanyProfile(this.companyName);
  }
}

export default CompanyProfileBuilder;
