import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveValidVariant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedAt: {
      displayName: 'DerivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDerivable: {
      displayName: 'IsDerivable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    platformTier: {
      displayName: 'PlatformTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    selectedFeatureIds: {
      displayName: 'SelectedFeatureIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    variantId: {
      displayName: 'VariantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    variantName: {
      displayName: 'VariantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Derives a new valid product variant from the feature model by selecting features that satisfy all structural constraints, and links it to the selected feature nodes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDerivable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly platformTier: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly selectedFeatureIds: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variantId: ActionParam.PrimitiveType<'string'>;

    readonly variantName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives a new valid product variant from the feature model by selecting features that satisfy all structural constraints, and links it to the selected feature nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveValidVariant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveValidVariant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives a new valid product variant from the feature model by selecting features that satisfy all structural constraints, and links it to the selected feature nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [derivedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDerivable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} platformTier
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} selectedFeatureIds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} variantId
 * @param {ActionParam.PrimitiveType<"string">} variantName
 */
export interface deriveValidVariant extends ActionDefinition<deriveValidVariant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveValidVariant';
    description: 'Derives a new valid product variant from the feature model by selecting features that satisfy all structural constraints, and links it to the selected feature nodes.';
    displayName: 'Derive Valid Variant';
    modifiedEntities: {
      ProductVariant: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveValidVariant.ParamsDefinition;
    rid: 'ri.action.derive-valid-variant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-valid-variant';

    signatures: deriveValidVariant.Signatures;
  };
  apiName: 'deriveValidVariant';
  type: 'action';
  unsanitizedApiName: 'derive-valid-variant';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveValidVariant: deriveValidVariant = {
  apiName: 'deriveValidVariant',
  type: 'action',
  unsanitizedApiName: 'derive-valid-variant',
  osdkMetadata: $osdkMetadata,
};
