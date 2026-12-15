import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeatureNode } from './FeatureNode.js';
import type { VariantBom } from './VariantBom.js';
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

export namespace ProductVariant {
  export type PropertyKeys =
    | 'createdAt'
    | 'derivedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isValid'
    | 'selectedFeatureCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'variantBomId'
    | 'variantId'
    | 'variantName';

  export interface Links {
    readonly bomVariant: $SingleLinkAccessor<VariantBom>;
    readonly selectedFeatures: FeatureNode.ObjectSet;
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
     *   display name: 'DerivedAt'
     */
    readonly derivedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SelectedFeatureCount'
     */
    readonly selectedFeatureCount: $PropType['integer'] | undefined;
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
     *   display name: 'VariantBomId'
     */
    readonly variantBomId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VariantId'
     */
    readonly variantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VariantName'
     */
    readonly variantName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductVariant, ProductVariant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductVariant.Props = keyof ProductVariant.Props,
  > = $Osdk.Instance<ProductVariant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductVariant.Props = keyof ProductVariant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductVariant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductVariant';
  primaryKeyApiName: 'variantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductVariant.ObjectSet;
    props: ProductVariant.Props;
    linksType: ProductVariant.Links;
    strictProps: ProductVariant.StrictProps;
    requiredProps: 'variantId';
    apiName: 'ProductVariant';
    description: 'A valid configuration derived from the feature model, representing a configured-to-order product (誂え).';
    displayName: 'Product Variant';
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
      bomVariant: $ObjectMetadata.Link<VariantBom, false>;
      selectedFeatures: $ObjectMetadata.Link<FeatureNode, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'variantId';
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
       *   display name: 'DerivedAt'
       */
      derivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SelectedFeatureCount'
       */
      selectedFeatureCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'VariantBomId'
       */
      variantBomId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VariantId'
       */
      variantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VariantName'
       */
      variantName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProductVariant';
    status: 'ACTIVE';
    titleProperty: 'variantId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductVariant = {
  type: 'object',
  apiName: 'ProductVariant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'variantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductVariant',
  },
} satisfies ProductVariant & { internalDoNotUseMetadata: { rid: string } } as ProductVariant;
