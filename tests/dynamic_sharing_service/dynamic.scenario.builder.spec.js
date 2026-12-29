import { describe, expect, it } from 'vitest';
import {
  DynamicPolicyBuilder,
  DynamicScenarioBuilder,
  ExtensionBuilder,
} from '../../index.js';
import DynamicScenario from '../../src/dynamic_sharing_service/dynamic.scenario.js';

describe('DynamicScenarioBuilder', () => {
  it('should build DynamicScenario', () => {
    const dynamicPolicy = new DynamicPolicyBuilder()
      .withFullName()
      .withGivenNames()
      .withWantedRememberMe()
      .build();

    const extension1 = new ExtensionBuilder()
      .withType('test-extension')
      .withContent({ test: 'content 1' })
      .build();

    const extension2 = new ExtensionBuilder()
      .withType('test-extension')
      .withContent({ test: 'content 2' })
      .build();

    const subject = {
      subject_id: 'some_subject_id_string',
    };

    const dynamicScenario = new DynamicScenarioBuilder()
      .withCallbackEndpoint('/test-callback')
      .withPolicy(dynamicPolicy)
      .withExtension(extension1)
      .withExtension(extension2)
      .withSubject(subject)
      .build();

    expect(dynamicScenario.getCallbackEndpoint()).toBe('/test-callback');
    expect(dynamicScenario.getDynamicPolicy()).toBe(dynamicPolicy);
    expect(dynamicScenario.getExtensions()).toEqual([extension1, extension2]);
    expect(dynamicScenario.getSubject()).toEqual(subject);

    const expectedJsonData = {
      callback_endpoint: '/test-callback',
      policy: {
        wanted: [
          {
            name: 'full_name',
            optional: false,
          },
          {
            name: 'given_names',
            optional: false,
          },
        ],
        wanted_auth_types: [],
        wanted_remember_me: false,
        wanted_remember_me_optional: false,
      },
      extensions: [
        {
          type: 'test-extension',
          content: {
            test: 'content 1',
          },
        },
        {
          type: 'test-extension',
          content: {
            test: 'content 2',
          },
        },
      ],
      subject: {
        subject_id: 'some_subject_id_string',
      },
    };
    const expectedJson = JSON.stringify(expectedJsonData);

    expect(dynamicScenario).toBeInstanceOf(DynamicScenario);
    expect(JSON.stringify(dynamicScenario)).toBe(expectedJson);
  });
});
