import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForestryStand } from './ForestryStand.js';
import type { DatomRecord } from './DatomRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TimberLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'datomId'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractionComplete'
    | 'governanceStatus'
    | 'logId'
    | 'logLengthMeters'
    | 'logVolumeCubicMeters'
    | 'ruttingIncident'
    | 'sourceTreeId'
    | 'standId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceDatom: $SingleLinkAccessor<DatomRecord>;
    readonly sourceStand: $SingleLinkAccessor<ForestryStand>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomId'
     */
    readonly datomId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExtractionComplete'
     */
    readonly extractionComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LogLengthMeters'
     */
    readonly logLengthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogVolumeCubicMeters'
     */
    readonly logVolumeCubicMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuttingIncident'
     */
    readonly ruttingIncident: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceTreeId'
     */
    readonly sourceTreeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TimberLog, TimberLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TimberLog.Props = keyof TimberLog.Props,
  > = $Osdk.Instance<TimberLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TimberLog.Props = keyof TimberLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TimberLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TimberLog';
  primaryKeyApiName: 'logId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TimberLog.ObjectSet;
    props: TimberLog.Props;
    linksType: TimberLog.Links;
    strictProps: TimberLog.StrictProps;
    requiredProps: 'logId';
    apiName: 'TimberLog';
    description: 'A bucked log extracted from a felled tree, tracked through extraction and loadout.';
    displayName: 'Timber Log';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceDatom: $ObjectMetadata.Link<DatomRecord, false>;
      sourceStand: $ObjectMetadata.Link<ForestryStand, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomId'
       */
      datomId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExtractionComplete'
       */
      extractionComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogLengthMeters'
       */
      logLengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogVolumeCubicMeters'
       */
      logVolumeCubicMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuttingIncident'
       */
      ruttingIncident: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceTreeId'
       */
      sourceTreeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TimberLog';
    status: 'ACTIVE';
    titleProperty: 'logId';
    type: 'object';
    visibility: undefined;
  };
}

export const TimberLog = {
  type: 'object',
  apiName: 'TimberLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TimberLog',
  },
} satisfies TimberLog & { internalDoNotUseMetadata: { rid: string } } as TimberLog;
