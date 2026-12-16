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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maxLoadTons: {
      displayName: 'MaxLoadTons';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeStatus: {
      displayName: 'RouteStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruttingRiskScore: {
      displayName: 'RuttingRiskScore';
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
    validatedAt: {
      displayName: 'ValidatedAt';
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
   * Runs soil rutting analysis and egress-permission checks, producing a validation digest for the route.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logId?: ActionParam.PrimitiveType<'string'> | null;

    readonly maxLoadTons: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly routeStatus: ActionParam.PrimitiveType<'string'>;

    readonly ruttingRiskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs soil rutting analysis and egress-permission checks, producing a validation digest for the route.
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
 * Runs soil rutting analysis and egress-permission checks, producing a validation digest for the route.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [logId]
 * @param {ActionParam.PrimitiveType<"integer">} maxLoadTons
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"string">} routeStatus
 * @param {ActionParam.PrimitiveType<"double">} ruttingRiskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateExtractionRoute extends ActionDefinition<validateExtractionRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateExtractionRoute';
    description: 'Runs soil rutting analysis and egress-permission checks, producing a validation digest for the route.';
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
