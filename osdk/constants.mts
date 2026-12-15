export const REPO_FULL_NAME = "cloud-itonami/app-itonami-soma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-soma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.somaforestrylogging" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSoma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Soma Forestry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for selective and regenerative directional felling, bucking, and log extraction operations within the soma forestry robotics domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/soma-forestry-logging-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForestryStand": "standId",
  "FellingPlan": "planId",
  "TimberLog": "logId",
  "HarvesterCell": "cellId",
  "ExtractionRoute": "routeId",
  "DatomRecord": "datomId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-directional-felling": {
    "objectType": "FellingPlan",
    "primaryKey": "planId"
  },
  "buck-extracted-log": {
    "objectType": "TimberLog",
    "primaryKey": "logId"
  },
  "transition-harvester-state": {
    "objectType": "HarvesterCell",
    "primaryKey": "cellId"
  },
  "validate-extraction-route": {
    "objectType": "ExtractionRoute",
    "primaryKey": "routeId"
  },
  "emit-datom-attestation": {
    "objectType": "DatomRecord",
    "primaryKey": "datomId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
