import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBomComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCategory: {
      displayName: 'ComponentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isManufactured: {
      displayName: 'IsManufactured';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    unitCost: {
      displayName: 'UnitCost';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Register a new component into the parts catalog for binding to feature selections.
   */
  export interface Params {
    readonly componentCategory: ActionParam.PrimitiveType<'string'>;

    readonly componentId: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isManufactured?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variantBomId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new component into the parts catalog for binding to feature selections.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBomComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBomComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new component into the parts catalog for binding to feature selections.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentCategory
 * @param {ActionParam.PrimitiveType<"string">} componentId
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isManufactured]
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [variantBomId]
 */
export interface registerBomComponent extends ActionDefinition<registerBomComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBomComponent';
    description: 'Register a new component into the parts catalog for binding to feature selections.';
    displayName: 'Register BOM Component';
    modifiedEntities: {
      BomComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBomComponent.ParamsDefinition;
    rid: 'ri.action.register-bom-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-bom-component';

    signatures: registerBomComponent.Signatures;
  };
  apiName: 'registerBomComponent';
  type: 'action';
  unsanitizedApiName: 'register-bom-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBomComponent: registerBomComponent = {
  apiName: 'registerBomComponent',
  type: 'action',
  unsanitizedApiName: 'register-bom-component',
  osdkMetadata: $osdkMetadata,
};
