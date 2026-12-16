import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateFeatureConstraint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    constraintId: {
      displayName: 'ConstraintId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    constraintType: {
      displayName: 'ConstraintType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    featureNodeId: {
      displayName: 'FeatureNodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSatisfied: {
      displayName: 'IsSatisfied';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceFeatureId: {
      displayName: 'SourceFeatureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetFeatureId: {
      displayName: 'TargetFeatureId';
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
  };

  /**
   * Validates whether a feature constraint is satisfied given the current feature selections, updating the isSatisfied flag and validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly constraintId: ActionParam.PrimitiveType<'string'>;

    readonly constraintType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly featureNodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceFeatureId: ActionParam.PrimitiveType<'string'>;

    readonly targetFeatureId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates whether a feature constraint is satisfied given the current feature selections, updating the isSatisfied flag and validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateFeatureConstraint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateFeatureConstraint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates whether a feature constraint is satisfied given the current feature selections, updating the isSatisfied flag and validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} constraintId
 * @param {ActionParam.PrimitiveType<"string">} constraintType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [featureNodeId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSatisfied]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceFeatureId
 * @param {ActionParam.PrimitiveType<"string">} targetFeatureId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateFeatureConstraint extends ActionDefinition<validateFeatureConstraint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateFeatureConstraint';
    description: 'Validates whether a feature constraint is satisfied given the current feature selections, updating the isSatisfied flag and validation digest.';
    displayName: 'Validate Feature Constraint';
    modifiedEntities: {
      FeatureConstraint: {
        created: true;
        modified: false;
      };
    };
    parameters: validateFeatureConstraint.ParamsDefinition;
    rid: 'ri.action.validate-feature-constraint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-feature-constraint';

    signatures: validateFeatureConstraint.Signatures;
  };
  apiName: 'validateFeatureConstraint';
  type: 'action';
  unsanitizedApiName: 'validate-feature-constraint';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateFeatureConstraint: validateFeatureConstraint = {
  apiName: 'validateFeatureConstraint',
  type: 'action',
  unsanitizedApiName: 'validate-feature-constraint',
  osdkMetadata: $osdkMetadata,
};
