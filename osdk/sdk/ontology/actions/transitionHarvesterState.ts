import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionHarvesterState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFellingCount: {
      displayName: 'ActiveFellingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellState: {
      displayName: 'CellState';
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
    lastCalibrationTimestamp: {
      displayName: 'LastCalibrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatorSafetyClearance: {
      displayName: 'OperatorSafetyClearance';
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
   * Advances the harvester cell state machine through its operational lifecycle.
   */
  export interface Params {
    readonly activeFellingCount: ActionParam.PrimitiveType<'integer'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatorSafetyClearance: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the harvester cell state machine through its operational lifecycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionHarvesterState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionHarvesterState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the harvester cell state machine through its operational lifecycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeFellingCount
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} operatorSafetyClearance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionHarvesterState extends ActionDefinition<transitionHarvesterState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionHarvesterState';
    description: 'Advances the harvester cell state machine through its operational lifecycle.';
    displayName: 'Transition Harvester Cell State';
    modifiedEntities: {
      HarvesterCell: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionHarvesterState.ParamsDefinition;
    rid: 'ri.action.transition-harvester-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-harvester-state';

    signatures: transitionHarvesterState.Signatures;
  };
  apiName: 'transitionHarvesterState';
  type: 'action';
  unsanitizedApiName: 'transition-harvester-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionHarvesterState: transitionHarvesterState = {
  apiName: 'transitionHarvesterState',
  type: 'action',
  unsanitizedApiName: 'transition-harvester-state',
  osdkMetadata: $osdkMetadata,
};
