import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeatureConstraint } from './FeatureConstraint.js';
import type { FeatureModelSnapshot } from './FeatureModelSnapshot.js';
import type { ProductVariant } from './ProductVariant.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'depth'
    | 'egressPermitted'
    | 'executionMode'
    | 'featureName'
    | 'featureNodeId'
    | 'governanceStatus'
    | 'isRoot'
    | 'lastModified'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'selectionType'
    | 'snapshotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'variantId';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly constraints: FeatureConstraint.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly selectingVariant: $SingleLinkAccessor<ProductVariant>;
    readonly snapshot: $SingleLinkAccessor<FeatureModelSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Depth'
     */
    readonly depth: $PropType['integer'] | undefined;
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
     *   display name: 'FeatureName'
     */
    readonly featureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeatureNodeId'
     */
    readonly featureNodeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRoot'
     */
    readonly isRoot: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SelectionType'
     */
    readonly selectionType: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'featureNodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FeatureNode.ObjectSet;
    props: FeatureNode.Props;
    linksType: FeatureNode.Links;
    strictProps: FeatureNode.StrictProps;
    requiredProps: 'featureNodeId';
    apiName: 'FeatureNode';
    description: 'A single feature in the product-line feature model tree, carrying selection semantics (mandatory, optional, xor, or) and structural constraints.';
    displayName: 'Feature Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      constraints: $ObjectMetadata.Link<FeatureConstraint, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      selectingVariant: $ObjectMetadata.Link<ProductVariant, false>;
      snapshot: $ObjectMetadata.Link<FeatureModelSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'featureNodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Depth'
       */
      depth: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FeatureName'
       */
      featureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeatureNodeId'
       */
      featureNodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRoot'
       */
      isRoot: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SelectionType'
       */
      selectionType: $PropertyDef<'string', 'nullable', 'single'>;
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
    titleProperty: 'featureNodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const FeatureNode = {
  type: 'object',
  apiName: 'FeatureNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'featureNodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FeatureNode',
  },
} satisfies FeatureNode & { internalDoNotUseMetadata: { rid: string } } as FeatureNode;
