import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureModelSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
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
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotLabel: {
      displayName: 'SnapshotLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalFeatureCount: {
      displayName: 'TotalFeatureCount';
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
    validVariantCount: {
      displayName: 'ValidVariantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Capture an immutable snapshot of the current feature model state for derivation and reporting.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotLabel: ActionParam.PrimitiveType<'string'>;

    readonly totalFeatureCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validVariantCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture an immutable snapshot of the current feature model state for derivation and reporting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureModelSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureModelSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture an immutable snapshot of the current feature model state for derivation and reporting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} snapshotLabel
 * @param {ActionParam.PrimitiveType<"integer">} totalFeatureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} validVariantCount
 */
export interface captureModelSnapshot extends ActionDefinition<captureModelSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureModelSnapshot';
    description: 'Capture an immutable snapshot of the current feature model state for derivation and reporting.';
    displayName: 'Capture Model Snapshot';
    modifiedEntities: {
      FeatureModelSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureModelSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-model-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-model-snapshot';

    signatures: captureModelSnapshot.Signatures;
  };
  apiName: 'captureModelSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-model-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureModelSnapshot: captureModelSnapshot = {
  apiName: 'captureModelSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-model-snapshot',
  osdkMetadata: $osdkMetadata,
};
