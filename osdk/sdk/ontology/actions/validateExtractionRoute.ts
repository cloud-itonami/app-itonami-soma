import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateExtractionRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastInspectionTimestamp: {
      displayName: 'LastInspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeActive: {
      displayName: 'RouteActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeLengthMeters: {
      displayName: 'RouteLengthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    soilLoadCapacity: {
      displayName: 'SoilLoadCapacity';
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
  };

  /**
   * Checks an extraction route against soil load capacity to prevent rutting.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeActive: ActionParam.PrimitiveType<'boolean'>;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly routeLengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly soilLoadCapacity: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks an extraction route against soil load capacity to prevent rutting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateExtractionRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateExtractionRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks an extraction route against soil load capacity to prevent rutting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} routeActive
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"double">} routeLengthMeters
 * @param {ActionParam.PrimitiveType<"double">} soilLoadCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateExtractionRoute extends ActionDefinition<validateExtractionRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateExtractionRoute';
    description: 'Checks an extraction route against soil load capacity to prevent rutting.';
    displayName: 'Validate Extraction Route';
    modifiedEntities: {
      ExtractionRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: validateExtractionRoute.ParamsDefinition;
    rid: 'ri.action.validate-extraction-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-extraction-route';

    signatures: validateExtractionRoute.Signatures;
  };
  apiName: 'validateExtractionRoute';
  type: 'action';
  unsanitizedApiName: 'validate-extraction-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateExtractionRoute: validateExtractionRoute = {
  apiName: 'validateExtractionRoute',
  type: 'action',
  unsanitizedApiName: 'validate-extraction-route',
  osdkMetadata: $osdkMetadata,
};
