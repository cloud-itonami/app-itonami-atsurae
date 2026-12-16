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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capturedAt: {
      displayName: 'CapturedAt';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotDigest: {
      displayName: 'SnapshotDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalConstraintCount: {
      displayName: 'TotalConstraintCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Creates an immutable snapshot of the current feature model tree and constraint graph, computing total counts and a content digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly totalConstraintCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalFeatureCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validVariantCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable snapshot of the current feature model tree and constraint graph, computing total counts and a content digest.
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
 * Creates an immutable snapshot of the current feature model tree and constraint graph, computing total counts and a content digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotDigest]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"integer">} totalConstraintCount
 * @param {ActionParam.PrimitiveType<"integer">} totalFeatureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [validVariantCount]
 */
export interface captureModelSnapshot extends ActionDefinition<captureModelSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureModelSnapshot';
    description: 'Creates an immutable snapshot of the current feature model tree and constraint graph, computing total counts and a content digest.';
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
