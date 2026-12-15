import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TimberLog } from './TimberLog.js';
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

export namespace ForestryStand {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSurveyTimestamp'
    | 'planId'
    | 'protectedTreeCount'
    | 'regionCode'
    | 'routeId'
    | 'soilCompactionRisk'
    | 'standId'
    | 'totalTrees'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly primaryRoute: $SingleLinkAccessor<ExtractionRoute>;
    readonly targetStand: $SingleLinkAccessor<FellingPlan>;
    readonly timberLogs: TimberLog.ObjectSet;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSurveyTimestamp'
     */
    readonly lastSurveyTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtectedTreeCount'
     */
    readonly protectedTreeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilCompactionRisk'
     */
    readonly soilCompactionRisk: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalTrees'
     */
    readonly totalTrees: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForestryStand, ForestryStand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryStand.Props = keyof ForestryStand.Props,
  > = $Osdk.Instance<ForestryStand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryStand.Props = keyof ForestryStand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForestryStand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForestryStand';
  primaryKeyApiName: 'standId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForestryStand.ObjectSet;
    props: ForestryStand.Props;
    linksType: ForestryStand.Links;
    strictProps: ForestryStand.StrictProps;
    requiredProps: 'standId';
    apiName: 'ForestryStand';
    description: 'A mapped forest stand containing trees eligible or ineligible for selective felling operations.';
    displayName: 'Forestry Stand';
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
      primaryRoute: $ObjectMetadata.Link<ExtractionRoute, false>;
      targetStand: $ObjectMetadata.Link<FellingPlan, false>;
      timberLogs: $ObjectMetadata.Link<TimberLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSurveyTimestamp'
       */
      lastSurveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtectedTreeCount'
       */
      protectedTreeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilCompactionRisk'
       */
      soilCompactionRisk: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalTrees'
       */
      totalTrees: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ForestryStand';
    status: 'ACTIVE';
    titleProperty: 'standId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForestryStand = {
  type: 'object',
  apiName: 'ForestryStand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForestryStand',
  },
} satisfies ForestryStand & { internalDoNotUseMetadata: { rid: string } } as ForestryStand;
