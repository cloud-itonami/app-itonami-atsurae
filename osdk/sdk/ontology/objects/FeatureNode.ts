import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeatureConstraint } from './FeatureConstraint.js';
import type { ProductVariant } from './ProductVariant.js';
import type { FeatureModelSnapshot } from './FeatureModelSnapshot.js';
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

export namespace FeatureNode {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'featureId'
    | 'featureLevel'
    | 'featureName'
    | 'featureType'
    | 'governanceStatus'
    | 'isPlatformFeature'
    | 'lastModified'
    | 'snapshotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'variantId';

  export interface Links {
    readonly capturingSnapshot: $SingleLinkAccessor<FeatureModelSnapshot>;
    readonly constraints: FeatureConstraint.ObjectSet;
    readonly selectingVariant: $SingleLinkAccessor<ProductVariant>;
  }

  export interface Props {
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
    readonly featureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FeatureLevel'
     */
    readonly featureLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeatureName'
     */
    readonly featureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeatureType'
     */
    readonly featureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPlatformFeature'
     */
    readonly isPlatformFeature: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VariantId'
     */
    readonly variantId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FeatureNode, FeatureNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeatureNode.Props = keyof FeatureNode.Props,
  > = $Osdk.Instance<FeatureNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeatureNode.Props = keyof FeatureNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FeatureNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FeatureNode';
  primaryKeyApiName: 'featureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FeatureNode.ObjectSet;
    props: FeatureNode.Props;
    linksType: FeatureNode.Links;
    strictProps: FeatureNode.StrictProps;
    requiredProps: 'featureId';
    apiName: 'FeatureNode';
    description: 'A single feature in the product-line feature model, typed as mandatory, optional, xor, or or, with structural constraints to other features.';
    displayName: 'Feature Node';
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
      capturingSnapshot: $ObjectMetadata.Link<FeatureModelSnapshot, false>;
      constraints: $ObjectMetadata.Link<FeatureConstraint, true>;
      selectingVariant: $ObjectMetadata.Link<ProductVariant, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'featureId';
    primaryKeyType: 'string';
    properties: {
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
      featureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeatureLevel'
       */
      featureLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeatureName'
       */
      featureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeatureType'
       */
      featureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPlatformFeature'
       */
      isPlatformFeature: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VariantId'
       */
      variantId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FeatureNode';
    status: 'ACTIVE';
    titleProperty: 'featureId';
    type: 'object';
    visibility: undefined;
  };
}

export const FeatureNode = {
  type: 'object',
  apiName: 'FeatureNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'featureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FeatureNode',
  },
} satisfies FeatureNode & { internalDoNotUseMetadata: { rid: string } } as FeatureNode;
