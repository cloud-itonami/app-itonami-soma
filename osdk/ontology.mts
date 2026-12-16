import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objForestryStand = defineObject({
  apiName: "ForestryStand",
  displayName: "Forestry Stand",
  pluralDisplayName: "Forestry Stands",
  description: "A mapped forest compartment containing marked trees, soil class, and harvest eligibility.",
  primaryKeyPropertyApiName: "standId",
  titlePropertyApiName: "standId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standId: str(),
    standName: str(),
    soilClass: str(),
    areaHectares: dbl(),
    oldGrowthProtected: bool(),
    lastSurveyedAt: ts(),
    cellId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFellingPlan = defineObject({
  apiName: "FellingPlan",
  displayName: "Felling Plan",
  pluralDisplayName: "Felling Plans",
  description: "Directional felling plan specifying fall lines, safety corridors, and tree-by-tree sequence.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    planStatus: str(),
    fallLineAngle: dbl(),
    safetyCorridorRadiusMeters: int(),
    unsafeFallLineDetected: bool(),
    standId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimberLog = defineObject({
  apiName: "TimberLog",
  displayName: "Timber Log",
  pluralDisplayName: "Timber Logs",
  description: "A bucked timber log with species, dimensions, and extraction readiness.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    species: str(),
    lengthMeters: dbl(),
    diameterCm: dbl(),
    extractionReady: bool(),
    buckTimestamp: ts(),
    planId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionRoute = defineObject({
  apiName: "ExtractionRoute",
  displayName: "Extraction Route",
  pluralDisplayName: "Extraction Routes",
  description: "A validated extraction route through the stand minimizing soil rutting and road damage.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeStatus: str(),
    ruttingRiskScore: dbl(),
    maxLoadTons: int(),
    validatedAt: ts(),
    logId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvesterCell = defineObject({
  apiName: "HarvesterCell",
  displayName: "Harvester Cell",
  pluralDisplayName: "Harvester Cells",
  description: "A robotics harvester unit operating within a forestry stand with state machine tracking.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellState: str(),
    operatorId: str(),
    totalLogsProcessed: int(),
    lastActiveAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "Datom Record",
  pluralDisplayName: "Datom Records",
  description: "An immutable datom attestation record binding actions to the Kotoba EA ledger.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    attestationDigest: str(),
    emittedAt: ts(),
    verified: bool(),
    sourceAction: str(),
    routeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandContainsFellingPlan = defineLink({
  apiName: "standContainsFellingPlan",
  one: {
    object: objForestryStand,
    metadata: {
      apiName: "fellingPlans",
      displayName: "fellingPlans",
      pluralDisplayName: "fellingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFellingPlan,
    metadata: {
      apiName: "parentStand",
      displayName: "parentStand",
      pluralDisplayName: "parentStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkFellingPlanYieldsTimberLog = defineLink({
  apiName: "fellingPlanYieldsTimberLog",
  one: {
    object: objFellingPlan,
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
      apiName: "sourceFellingPlan",
      displayName: "sourceFellingPlan",
      pluralDisplayName: "sourceFellingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkTimberLogAssignedToExtractionRoute = defineLink({
  apiName: "timberLogAssignedToExtractionRoute",
  one: {
    object: objTimberLog,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionRoute,
    metadata: {
      apiName: "logRecord",
      displayName: "logRecord",
      pluralDisplayName: "logRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logId",
});

export const linkHarvesterCellOperatesInStand = defineLink({
  apiName: "harvesterCellOperatesInStand",
  one: {
    object: objHarvesterCell,
    metadata: {
      apiName: "operatedStands",
      displayName: "operatedStands",
      pluralDisplayName: "operatedStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "activeCell",
      displayName: "activeCell",
      pluralDisplayName: "activeCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkExtractionRouteEmitsDatomRecord = defineLink({
  apiName: "extractionRouteEmitsDatomRecord",
  one: {
    object: objExtractionRoute,
    metadata: {
      apiName: "emittedDatomRecords",
      displayName: "emittedDatomRecords",
      pluralDisplayName: "emittedDatomRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "sourceRoute",
      displayName: "sourceRoute",
      pluralDisplayName: "sourceRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "somaForestryOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "somaForestryOntologyGovernedRecords",
      displayName: "somaForestryOntologyGovernedRecords",
      pluralDisplayName: "somaForestryOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "somaForestryOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "somaForestryOntologyDomainItems",
      displayName: "somaForestryOntologyDomainItems",
      pluralDisplayName: "somaForestryOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateDirectionalFelling = defineCreateObjectAction({
  objectType: objFellingPlan,
  apiName: "initiate-directional-felling",
  displayName: "Initiate Directional Felling",
  description: "Creates a new directional felling plan for a marked tree, validating fall line safety and old-growth protection constraints.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    planStatus: reqStr(),
    fallLineAngle: reqDbl(),
    safetyCorridorRadiusMeters: reqInt(),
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
  displayName: "Transition Harvester State",
  description: "Advances the harvester cell state machine from one state to another (e.g., IDLE → FELLING → BUCKING).",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellState: reqStr(),
    operatorId: reqStr(),
    totalLogsProcessed: reqInt(),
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
  description: "Runs soil rutting analysis and egress-permission checks, producing a validation digest for the route.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeStatus: reqStr(),
    ruttingRiskScore: reqDbl(),
    maxLoadTons: reqInt(),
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
  description: "Emits an immutable datom attestation to the Kotoba EA ledger binding a completed action to the audit trail.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    attestationDigest: reqStr(),
    emittedAt: reqTs(),
    verified: reqBool(),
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
  description: "Records bucking completion for a timber log, computing final dimensions and marking extraction readiness.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    species: reqStr(),
    lengthMeters: reqDbl(),
    diameterCm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
