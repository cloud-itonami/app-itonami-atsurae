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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    selectedFeatureCount: {
      displayName: 'SelectedFeatureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    variantBomId: {
      displayName: 'VariantBomId';
      multiplicity: false;
      nullable: true;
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
   * Derive a new valid product variant from the feature model by selecting features that satisfy all active constraints.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly selectedFeatureCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variantBomId?: ActionParam.PrimitiveType<'string'> | null;

    readonly variantId: ActionParam.PrimitiveType<'string'>;

    readonly variantName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive a new valid product variant from the feature model by selecting features that satisfy all active constraints.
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
 * Derive a new valid product variant from the feature model by selecting features that satisfy all active constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [derivedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"integer">} selectedFeatureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [variantBomId]
 * @param {ActionParam.PrimitiveType<"string">} variantId
 * @param {ActionParam.PrimitiveType<"string">} variantName
 */
export interface deriveValidVariant extends ActionDefinition<deriveValidVariant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveValidVariant';
    description: 'Derive a new valid product variant from the feature model by selecting features that satisfy all active constraints.';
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
