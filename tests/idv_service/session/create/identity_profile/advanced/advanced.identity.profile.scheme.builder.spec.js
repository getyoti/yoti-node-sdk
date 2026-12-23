import { describe, expect, it } from 'vitest';
import OrthogonalRestrictionsFilterBuilder from '../../../../../../src/idv_service/session/create/filters/orthogonal/orthogonal.restrictions.filter.builder.js';
import AdvancedIdentityProfileSchemeBuilder from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.scheme.builder.js';
import AdvancedIdentityProfileSchemeConfigBuilder from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.scheme.config.builder.js';
import AdvancedIdentityProfileScheme from '../../../../../../src/idv_service/session/create/identity_profile/advanced/advanced.identity.profile.scheme.js';

describe('AdvancedIdentityProfileSchemeBuilder', () => {
  it('should build AdvancedIdentityProfileScheme (without config)', () => {
    const advancedIdentityProfileScheme =
      new AdvancedIdentityProfileSchemeBuilder()
        .withType('DBS')
        .withObjective('STANDARD')
        .withLabel('dbs-standard')
        .build();

    expect(advancedIdentityProfileScheme).toBeInstanceOf(
      AdvancedIdentityProfileScheme,
    );

    const expectedJson = JSON.stringify({
      type: 'DBS',
      objective: 'STANDARD',
      label: 'dbs-standard',
    });

    expect(JSON.stringify(advancedIdentityProfileScheme)).toBe(expectedJson);
  });
  it('should build AdvancedIdentityProfileScheme (without config, nor objective, nor label)', () => {
    const advancedIdentityProfileScheme =
      new AdvancedIdentityProfileSchemeBuilder()
        .withType('RTW')
        .withLabel('some-rtw')
        .build();

    expect(advancedIdentityProfileScheme).toBeInstanceOf(
      AdvancedIdentityProfileScheme,
    );

    const expectedJson = JSON.stringify({
      type: 'RTW',
      label: 'some-rtw',
    });

    expect(JSON.stringify(advancedIdentityProfileScheme)).toBe(expectedJson);
  });
  it('should build AdvancedIdentityProfileScheme (with config)', () => {
    const documentFilter = new OrthogonalRestrictionsFilterBuilder()
      .withWhitelistedDocumentTypes(['DRIVING_LICENCE'])
      .withAllowNonLatinDocuments(true)
      .build();

    const advancedIdentityProfileSchemeConfig =
      new AdvancedIdentityProfileSchemeConfigBuilder()
        .withFilter(documentFilter)
        .build();

    const advancedIdentityProfileScheme =
      new AdvancedIdentityProfileSchemeBuilder()
        .withType('DBS')
        .withObjective('STANDARD')
        .withLabel('dbs-standard')
        .withConfig(advancedIdentityProfileSchemeConfig)
        .build();

    expect(advancedIdentityProfileScheme).toBeInstanceOf(
      AdvancedIdentityProfileScheme,
    );

    const expectedJson = JSON.stringify({
      type: 'DBS',
      objective: 'STANDARD',
      label: 'dbs-standard',
      config: JSON.parse(JSON.stringify(advancedIdentityProfileSchemeConfig)),
    });

    expect(JSON.stringify(advancedIdentityProfileScheme)).toBe(expectedJson);
  });
  describe('#withType', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileSchemeBuilder().withType(123);
      }).toThrow(TypeError);
    });
  });
  describe('#withLabel', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileSchemeBuilder().withLabel(123);
      }).toThrow(TypeError);
    });
  });
  describe('#withObjective', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileSchemeBuilder().withObjective(123);
      }).toThrow(TypeError);
    });
  });
  describe('#withConfig', () => {
    it('should error when called with incorrect argument type', () => {
      expect(() => {
        new AdvancedIdentityProfileSchemeBuilder().withConfig(123);
      }).toThrow(TypeError);
    });
  });
});
