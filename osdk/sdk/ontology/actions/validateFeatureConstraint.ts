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
    constraintDescription: {
      displayName: 'ConstraintDescription';
      multiplicity: false;
      nullable: false;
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
    featureId: {
      displayName: 'FeatureId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Validate that a feature constraint is structurally consistent with the current feature model topology.
   */
  export interface Params {
    readonly constraintDescription: ActionParam.PrimitiveType<'string'>;

    readonly constraintId: ActionParam.PrimitiveType<'string'>;

    readonly constraintType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly featureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate that a feature constraint is structurally consistent with the current feature model topology.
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
 * Validate that a feature constraint is structurally consistent with the current feature model topology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} constraintDescription
 * @param {ActionParam.PrimitiveType<"string">} constraintId
 * @param {ActionParam.PrimitiveType<"string">} constraintType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [featureId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateFeatureConstraint extends ActionDefinition<validateFeatureConstraint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateFeatureConstraint';
    description: 'Validate that a feature constraint is structurally consistent with the current feature model topology.';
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
