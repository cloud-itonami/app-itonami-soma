import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-soma under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objForestryStand = defineObject({
  apiName: "ForestryStand",
  displayName: "Forestry Stand",
  pluralDisplayName: "Forestry Stands",
  description: "A mapped forest stand containing trees eligible or ineligible for selective felling operations.",
  primaryKeyPropertyApiName: "standId",
  titlePropertyApiName: "standId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standId: str(),
    regionCode: str(),
    totalTrees: int(),
    protectedTreeCount: int(),
    soilCompactionRisk: dbl(),
    lastSurveyTimestamp: ts(),
    planId: str(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFellingPlan = defineObject({
  apiName: "FellingPlan",
  displayName: "Felling Plan",
  pluralDisplayName: "Felling Plans",
  description: "A directional felling plan specifying which trees to fell, fall lines, and safety constraints.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    targetStandId: str(),
    fallLineAngle: dbl(),
    unsafeFallLine: bool(),
    regenerationCommitment: bool(),
    createdTimestamp: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimberLog = defineObject({
  apiName: "TimberLog",
  displayName: "Timber Log",
  pluralDisplayName: "Timber Logs",
  description: "A bucked log extracted from a felled tree, tracked through extraction and loadout.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    sourceTreeId: str(),
    logLengthMeters: dbl(),
    logVolumeCubicMeters: dbl(),
    extractionComplete: bool(),
    ruttingIncident: bool(),
    standId: str(),
    datomId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvesterCell = defineObject({
  apiName: "HarvesterCell",
  displayName: "Harvester Cell",
  pluralDisplayName: "Harvester Cells",
  description: "A robotics harvester cell responsible for directional felling and bucking operations.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellState: str(),
    operatorSafetyClearance: bool(),
    activeFellingCount: int(),
    lastCalibrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionRoute = defineObject({
  apiName: "ExtractionRoute",
  displayName: "Extraction Route",
  pluralDisplayName: "Extraction Routes",
  description: "A planned extraction route for moving logs out of the stand without rutting the soil.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeLengthMeters: dbl(),
    soilLoadCapacity: dbl(),
    routeActive: bool(),
    lastInspectionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "Datom Record",
  pluralDisplayName: "Datom Records",
  description: "An EAVT datom log entry emitted by soma methods for kotoba attestation and audit.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    attribute: str(),
    value: str(),
    txId: int(),
    validTimestamp: ts(),
    attested: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandContainsTree = defineLink({
  apiName: "standContainsTree",
  one: {
    object: objForestryStand,
    metadata: {
      apiName: "timberLogs",
      displayName: "timberLogs",
      pluralDisplayName: "timberLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimberLog,
    metadata: {
      apiName: "sourceStand",
      displayName: "sourceStand",
      pluralDisplayName: "sourceStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkPlanTargetsStand = defineLink({
  apiName: "planTargetsStand",
  one: {
    object: objFellingPlan,
    metadata: {
      apiName: "fellingPlans",
      displayName: "fellingPlans",
      pluralDisplayName: "fellingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "targetStand",
      displayName: "targetStand",
      pluralDisplayName: "targetStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCellExecutesPlan = defineLink({
  apiName: "cellExecutesPlan",
  one: {
    object: objHarvesterCell,
    metadata: {
      apiName: "executedPlans",
      displayName: "executedPlans",
      pluralDisplayName: "executedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFellingPlan,
    metadata: {
      apiName: "assignedCell",
      displayName: "assignedCell",
      pluralDisplayName: "assignedCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkRouteServesStand = defineLink({
  apiName: "routeServesStand",
  one: {
    object: objExtractionRoute,
    metadata: {
      apiName: "servedStands",
      displayName: "servedStands",
      pluralDisplayName: "servedStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "primaryRoute",
      displayName: "primaryRoute",
      pluralDisplayName: "primaryRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkDatomAttestsLog = defineLink({
  apiName: "datomAttestsLog",
  one: {
    object: objDatomRecord,
    metadata: {
      apiName: "attestedLogs",
      displayName: "attestedLogs",
      pluralDisplayName: "attestedLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimberLog,
    metadata: {
      apiName: "sourceDatom",
      displayName: "sourceDatom",
      pluralDisplayName: "sourceDatom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "datomId",
});

export const actionInitiateDirectionalFelling = defineCreateObjectAction({
  objectType: objFellingPlan,
  apiName: "initiate-directional-felling",
  displayName: "Initiate Directional Felling",
  description: "Creates a new directional felling plan for a target stand, enforcing safety and regeneration constraints.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    targetStandId: reqStr(),
    fallLineAngle: reqDbl(),
    unsafeFallLine: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuckExtractedLog = defineCreateObjectAction({
  objectType: objTimberLog,
  apiName: "buck-extracted-log",
  displayName: "Buck Extracted Log",
  description: "Bucks a felled tree stem into value-maximizing logs and records volume metrics.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    sourceTreeId: reqStr(),
    logLengthMeters: reqDbl(),
    logVolumeCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionHarvesterState = defineCreateObjectAction({
  objectType: objHarvesterCell,
  apiName: "transition-harvester-state",
  displayName: "Transition Harvester Cell State",
  description: "Advances the harvester cell state machine through its operational lifecycle.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellState: reqStr(),
    operatorSafetyClearance: reqBool(),
    activeFellingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateExtractionRoute = defineCreateObjectAction({
  objectType: objExtractionRoute,
  apiName: "validate-extraction-route",
  displayName: "Validate Extraction Route",
  description: "Checks an extraction route against soil load capacity to prevent rutting.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeLengthMeters: reqDbl(),
    soilLoadCapacity: reqDbl(),
    routeActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatomAttestation = defineCreateObjectAction({
  objectType: objDatomRecord,
  apiName: "emit-datom-attestation",
  displayName: "Emit Datom Attestation",
  description: "Emits an EAVT datom record for kotoba attestation and audit trail.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
    txId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
