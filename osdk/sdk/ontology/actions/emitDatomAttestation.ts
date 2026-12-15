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
    attested: {
      displayName: 'Attested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    attribute: {
      displayName: 'Attribute';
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
    txId: {
      displayName: 'TxId';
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
    validTimestamp: {
      displayName: 'ValidTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Emits an EAVT datom record for kotoba attestation and audit trail.
   */
  export interface Params {
    readonly attested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly attribute: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly txId: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly value: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits an EAVT datom record for kotoba attestation and audit trail.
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
 * Emits an EAVT datom record for kotoba attestation and audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [attested]
 * @param {ActionParam.PrimitiveType<"string">} attribute
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} txId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} value
 */
export interface emitDatomAttestation extends ActionDefinition<emitDatomAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomAttestation';
    description: 'Emits an EAVT datom record for kotoba attestation and audit trail.';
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
