import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace composeVariantBom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    composedAt: {
      displayName: 'ComposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    totalComponentCount: {
      displayName: 'TotalComponentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compose a bill of materials for a product variant by binding components to each selected feature.
   */
  export interface Params {
    readonly composedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalComponentCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variantBomId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compose a bill of materials for a product variant by binding components to each selected feature.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: composeVariantBom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<composeVariantBom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compose a bill of materials for a product variant by binding components to each selected feature.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} composedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalComponentCount
 * @param {ActionParam.PrimitiveType<"double">} totalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} variantBomId
 */
export interface composeVariantBom extends ActionDefinition<composeVariantBom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'composeVariantBom';
    description: 'Compose a bill of materials for a product variant by binding components to each selected feature.';
    displayName: 'Compose Variant BOM';
    modifiedEntities: {
      VariantBom: {
        created: true;
        modified: false;
      };
    };
    parameters: composeVariantBom.ParamsDefinition;
    rid: 'ri.action.compose-variant-bom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compose-variant-bom';

    signatures: composeVariantBom.Signatures;
  };
  apiName: 'composeVariantBom';
  type: 'action';
  unsanitizedApiName: 'compose-variant-bom';
  osdkMetadata: typeof $osdkMetadata;
}

export const composeVariantBom: composeVariantBom = {
  apiName: 'composeVariantBom',
  type: 'action',
  unsanitizedApiName: 'compose-variant-bom',
  osdkMetadata: $osdkMetadata,
};
