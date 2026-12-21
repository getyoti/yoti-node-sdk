import { describe, expect, it } from 'vitest';
import OrthogonalRestrictionsFilterBuilder from '../../../../../../src/idv_service/session/create/filters/orthogonal/orthogonal.restrictions.filter.builder.js';
import AdvancedIdentityProfileBuilder from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.builder.js';
import AdvancedIdentityProfile from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.js';
import AdvancedIdentityProfileSchemeBuilder from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.scheme.builder.js';
import AdvancedIdentityProfileSchemeConfigBuilder from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.scheme.config.builder.js';

function getScheme(type, objective, label, filterDocumentType = null) {
  const builder = new AdvancedIdentityProfileSchemeBuilder()
    .withType(type)
    .withLabel(label);
  if (objective) {
    builder.withObjective(objective);
  }

  if (filterDocumentType) {
    const documentFilter = new OrthogonalRestrictionsFilterBuilder()
      .withWhitelistedDocumentTypes([filterDocumentType])
      .withAllowNonLatinDocuments(true)
      .build();
    const advancedIdentityProfileSchemeConfig =
      new AdvancedIdentityProfileSchemeConfigBuilder()
        .withFilter(documentFilter)
        .build();

    builder.withConfig(advancedIdentityProfileSchemeConfig);
  }

  return builder.build();
}

describe('AdvancedIdentityProfileSchemeBuilder', () => {
  it('should build AdvancedIdentityProfileScheme (1 scheme)', () => {
    const scheme = getScheme('DBS', 'STANDARD', 'dbs-standard');
    const advancedIdentityProfile = new AdvancedIdentityProfileBuilder()
      .withTrustFramework('UK_TFIDA')
      .withScheme(scheme)
      .build();

    expect(advancedIdentityProfile).toBeInstanceOf(AdvancedIdentityProfile);

    const expectedJson = JSON.stringify({
      trust_framework: 'UK_TFIDA',
      schemes: [JSON.parse(JSON.stringify(scheme))],
    });

    expect(JSON.stringify(advancedIdentityProfile)).toBe(expectedJson);
  });

  it('should build AdvancedIdentityProfileScheme (2 schemes)', () => {
    const scheme1 = getScheme('DBS', 'STANDARD', 'dbs-standard');
    const scheme2 = getScheme('RTW', null, 'some-rtw', 'PASSPORT');
    const advancedIdentityProfile = new AdvancedIdentityProfileBuilder()
      .withTrustFramework('UK_TFIDA')
      .withScheme(scheme1)
      .withScheme(scheme2)
      .build();

    expect(advancedIdentityProfile).toBeInstanceOf(AdvancedIdentityProfile);

    const expectedJson = JSON.stringify({
      trust_framework: 'UK_TFIDA',
      schemes: [
        JSON.parse(JSON.stringify(scheme1)),
        JSON.parse(JSON.stringify(scheme2)),
      ],
    });

    expect(JSON.stringify(advancedIdentityProfile)).toBe(expectedJson);
  });

  describe('#withTrustFramework', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileBuilder().withTrustFramework(123);
      }).toThrow(TypeError);
    });
  });

  describe('#withScheme (invalid)', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileBuilder().withScheme({ not: 'a-scheme' });
      }).toThrow(TypeError);
    });
  });
});
