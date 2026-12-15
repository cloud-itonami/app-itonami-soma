import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buckExtractedLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomId: {
      displayName: 'DatomId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    extractionComplete: {
      displayName: 'ExtractionComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logLengthMeters: {
      displayName: 'LogLengthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    logVolumeCubicMeters: {
      displayName: 'LogVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ruttingIncident: {
      displayName: 'RuttingIncident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceTreeId: {
      displayName: 'SourceTreeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: true;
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
   * Bucks a felled tree stem into value-maximizing logs and records volume metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly logLengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly logVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly ruttingIncident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceTreeId: ActionParam.PrimitiveType<'string'>;

    readonly standId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bucks a felled tree stem into value-maximizing logs and records volume metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buckExtractedLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buckExtractedLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bucks a felled tree stem into value-maximizing logs and records volume metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [datomId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [extractionComplete]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"double">} logLengthMeters
 * @param {ActionParam.PrimitiveType<"double">} logVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"boolean">} [ruttingIncident]
 * @param {ActionParam.PrimitiveType<"string">} sourceTreeId
 * @param {ActionParam.PrimitiveType<"string">} [standId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buckExtractedLog extends ActionDefinition<buckExtractedLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buckExtractedLog';
    description: 'Bucks a felled tree stem into value-maximizing logs and records volume metrics.';
    displayName: 'Buck Extracted Log';
    modifiedEntities: {
      TimberLog: {
        created: true;
        modified: false;
      };
    };
    parameters: buckExtractedLog.ParamsDefinition;
    rid: 'ri.action.buck-extracted-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'buck-extracted-log';

    signatures: buckExtractedLog.Signatures;
  };
  apiName: 'buckExtractedLog';
  type: 'action';
  unsanitizedApiName: 'buck-extracted-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const buckExtractedLog: buckExtractedLog = {
  apiName: 'buckExtractedLog',
  type: 'action',
  unsanitizedApiName: 'buck-extracted-log',
  osdkMetadata: $osdkMetadata,
};
