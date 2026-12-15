import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForestryStand } from './ForestryStand.js';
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

export namespace ExtractionRoute {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastInspectionTimestamp'
    | 'routeActive'
    | 'routeId'
    | 'routeLengthMeters'
    | 'soilLoadCapacity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly servedStands: ForestryStand.ObjectSet;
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
     *   display name: 'LastInspectionTimestamp'
     */
    readonly lastInspectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteActive'
     */
    readonly routeActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RouteLengthMeters'
     */
    readonly routeLengthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilLoadCapacity'
     */
    readonly soilLoadCapacity: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExtractionRoute, ExtractionRoute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExtractionRoute.Props = keyof ExtractionRoute.Props,
  > = $Osdk.Instance<ExtractionRoute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExtractionRoute.Props = keyof ExtractionRoute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExtractionRoute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExtractionRoute';
  primaryKeyApiName: 'routeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExtractionRoute.ObjectSet;
    props: ExtractionRoute.Props;
    linksType: ExtractionRoute.Links;
    strictProps: ExtractionRoute.StrictProps;
    requiredProps: 'routeId';
    apiName: 'ExtractionRoute';
    description: 'A planned extraction route for moving logs out of the stand without rutting the soil.';
    displayName: 'Extraction Route';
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
      servedStands: $ObjectMetadata.Link<ForestryStand, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'routeId';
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
       *   display name: 'LastInspectionTimestamp'
       */
      lastInspectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteActive'
       */
      routeActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteLengthMeters'
       */
      routeLengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilLoadCapacity'
       */
      soilLoadCapacity: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ExtractionRoute';
    status: 'ACTIVE';
    titleProperty: 'routeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExtractionRoute = {
  type: 'object',
  apiName: 'ExtractionRoute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'routeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExtractionRoute',
  },
} satisfies ExtractionRoute & { internalDoNotUseMetadata: { rid: string } } as ExtractionRoute;
