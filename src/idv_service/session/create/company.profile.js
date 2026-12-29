import Validation from '../../../yoti_common/validation.js';

class CompanyProfile {
  /**
   * @param {string} companyName
   *   The company name
   */
  constructor(companyName) {
    Validation.isString(companyName, 'companyName');
    /** @private */
    this.companyName = companyName;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      company_name: this.companyName,
    };
  }
}

export default CompanyProfile;
