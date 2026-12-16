import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatomAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationDigest: {
      displayName: 'AttestationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    datomId: {
      displayName: 'DatomId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceAction: {
      displayName: 'SourceAction';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Emits an immutable datom attestation to the Kotoba EA ledger binding a completed action to the audit trail.
   */
  export interface Params {
    readonly attestationDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceAction?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits an immutable datom attestation to the Kotoba EA ledger binding a completed action to the audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatomAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatomAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits an immutable datom attestation to the Kotoba EA ledger binding a completed action to the audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceAction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} verified
 */
export interface emitDatomAttestation extends ActionDefinition<emitDatomAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomAttestation';
    description: 'Emits an immutable datom attestation to the Kotoba EA ledger binding a completed action to the audit trail.';
    displayName: 'Emit Datom Attestation';
    modifiedEntities: {
      DatomRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatomAttestation.ParamsDefinition;
    rid: 'ri.action.emit-datom-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom-attestation';

    signatures: emitDatomAttestation.Signatures;
  };
  apiName: 'emitDatomAttestation';
  type: 'action';
  unsanitizedApiName: 'emit-datom-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatomAttestation: emitDatomAttestation = {
  apiName: 'emitDatomAttestation',
  type: 'action',
  unsanitizedApiName: 'emit-datom-attestation',
  osdkMetadata: $osdkMetadata,
};
