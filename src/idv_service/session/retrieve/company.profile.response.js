import Validation from '../../../yoti_common/validation.js';

class CompanyProfileResponse {
  constructor(response) {
    Validation.isString(response.company_name, 'company_name');
    /** @private */
    this.companyName = response.company_name;
  }

  /**
   * @returns {string}
   */
  getCompanyName() {
    return this.companyName;
  }
}

export default CompanyProfileResponse;
