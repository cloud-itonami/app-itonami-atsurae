import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BomComponent } from './BomComponent.js';
import type { ProductVariant } from './ProductVariant.js';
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

export namespace VariantBom {
  export type PropertyKeys =
    | 'composedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'totalComponentCount'
    | 'totalCost'
    | 'updatedAt'
    | 'validationDigest'
    | 'variantBomId';

  export interface Links {
    readonly bom: ProductVariant.ObjectSet;
    readonly components: BomComponent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComposedAt'
     */
    readonly composedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalComponentCount'
     */
    readonly totalComponentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCost'
     */
    readonly totalCost: $PropType['double'] | undefined;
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
    readonly variantBomId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VariantBom, VariantBom.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VariantBom.Props = keyof VariantBom.Props,
  > = $Osdk.Instance<VariantBom, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VariantBom.Props = keyof VariantBom.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VariantBom extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VariantBom';
  primaryKeyApiName: 'variantBomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VariantBom.ObjectSet;
    props: VariantBom.Props;
    linksType: VariantBom.Links;
    strictProps: VariantBom.StrictProps;
    requiredProps: 'variantBomId';
    apiName: 'VariantBom';
    description: 'The composed bill of materials for a specific product variant, listing all components bound by the selected features.';
    displayName: 'Variant BOM';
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
      bom: $ObjectMetadata.Link<ProductVariant, true>;
      components: $ObjectMetadata.Link<BomComponent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'variantBomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComposedAt'
       */
      composedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalComponentCount'
       */
      totalComponentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCost'
       */
      totalCost: $PropertyDef<'double', 'nullable', 'single'>;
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
      variantBomId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.VariantBom';
    status: 'ACTIVE';
    titleProperty: 'variantBomId';
    type: 'object';
    visibility: undefined;
  };
}

export const VariantBom = {
  type: 'object',
  apiName: 'VariantBom',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'variantBomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VariantBom',
  },
} satisfies VariantBom & { internalDoNotUseMetadata: { rid: string } } as VariantBom;
