import Validation from '../../../../yoti_common/validation.js';
import AllowedProvider from './allowed.provider.js';

class AllowedProviderBuilder {
  withName(provider) {
    Validation.isString(provider, 'provider');
    this.name = provider;
    return this;
  }

  /**
   * @returns {AllowedProvider}
   */
  build() {
    return new AllowedProvider(this.name);
  }
}

export default AllowedProviderBuilder;
