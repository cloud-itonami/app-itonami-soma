import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FellingPlan } from './FellingPlan.js';
import type { ExtractionRoute } from './ExtractionRoute.js';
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
    | 'buckTimestamp'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'diameterCm'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractionReady'
    | 'governanceStatus'
    | 'lengthMeters'
    | 'logId'
    | 'ontologyVerificationState'
    | 'planId'
    | 'repositoryAnchorId'
    | 'species'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedRoutes: ExtractionRoute.ObjectSet;
    readonly sourceFellingPlan: $SingleLinkAccessor<FellingPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuckTimestamp'
     */
    readonly buckTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiameterCm'
     */
    readonly diameterCm: $PropType['double'] | undefined;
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
     *   display name: 'ExtractionReady'
     */
    readonly extractionReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LengthMeters'
     */
    readonly lengthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Species'
     */
    readonly species: $PropType['string'] | undefined;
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
    description: 'A bucked timber log with species, dimensions, and extraction readiness.';
    displayName: 'Timber Log';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      assignedRoutes: $ObjectMetadata.Link<ExtractionRoute, true>;
      sourceFellingPlan: $ObjectMetadata.Link<FellingPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuckTimestamp'
       */
      buckTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiameterCm'
       */
      diameterCm: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExtractionReady'
       */
      extractionReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LengthMeters'
       */
      lengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Species'
       */
      species: $PropertyDef<'string', 'nullable', 'single'>;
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
