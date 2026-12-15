import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeatureNode } from './FeatureNode.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FeatureConstraint {
  export type PropertyKeys =
    | 'constraintDescription'
    | 'constraintId'
    | 'constraintType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'featureId'
    | 'governanceStatus'
    | 'isActive'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly constrainedFeature: $SingleLinkAccessor<FeatureNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConstraintDescription'
     */
    readonly constraintDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConstraintId'
     */
    readonly constraintId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConstraintType'
     */
    readonly constraintType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeatureId'
     */
    readonly featureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FeatureConstraint, FeatureConstraint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeatureConstraint.Props = keyof FeatureConstraint.Props,
  > = $Osdk.Instance<FeatureConstraint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeatureConstraint.Props = keyof FeatureConstraint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FeatureConstraint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FeatureConstraint';
  primaryKeyApiName: 'constraintId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FeatureConstraint.ObjectSet;
    props: FeatureConstraint.Props;
    linksType: FeatureConstraint.Links;
    strictProps: FeatureConstraint.StrictProps;
    requiredProps: 'constraintId';
    apiName: 'FeatureConstraint';
    description: 'A structural constraint between two features: requires, excludes, or binds a part to a feature selection.';
    displayName: 'Feature Constraint';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      constrainedFeature: $ObjectMetadata.Link<FeatureNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'constraintId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConstraintDescription'
       */
      constraintDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstraintId'
       */
      constraintId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstraintType'
       */
      constraintType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeatureId'
       */
      featureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FeatureConstraint';
    status: 'ACTIVE';
    titleProperty: 'constraintId';
    type: 'object';
    visibility: undefined;
  };
}

export const FeatureConstraint = {
  type: 'object',
  apiName: 'FeatureConstraint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'constraintId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FeatureConstraint',
  },
} satisfies FeatureConstraint & { internalDoNotUseMetadata: { rid: string } } as FeatureConstraint;
