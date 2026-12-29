import ExtensionBuilder from './extension/extension.builder.js';
import LocationConstraintExtensionBuilder from './extension/location.constraint.extension.builder.js';
import ThirdPartyAttributeExtensionBuilder from './extension/third.party.attribute.extension.builder.js';
import TransactionalFlowExtensionBuilder from './extension/transactional.flow.extension.builder.js';
import ConstraintsBuilder from './policy/constraints.builder.js';
import PolicyBuilder from './policy/policy.builder.js';
import SourceConstraintBuilder from './policy/source.constraint.builder.js';
import WantedAnchorBuilder from './policy/wanted.anchor.builder.js';
import WantedAttributeBuilder from './policy/wanted.attribute.builder.js';
import ShareSessionConfigurationBuilder from './share.session.configuration.builder.js';
import ShareSessionNotificationBuilder from './share.session.notification.builder.js';

export { default as DigitalIdentityServiceError } from './digital.identity.service.error.js';
export { default as DigitalIdentityService } from './digital.identity.service.js';

export const DigitalIdentityBuilders = {
  LocationConstraintExtensionBuilder,
  TransactionalFlowExtensionBuilder,
  ThirdPartyAttributeExtensionBuilder,
  ExtensionBuilder,
  WantedAnchorBuilder,
  SourceConstraintBuilder,
  ConstraintsBuilder,
  WantedAttributeBuilder,
  PolicyBuilder,
  ShareSessionConfigurationBuilder,
  ShareSessionNotificationBuilder,
};
