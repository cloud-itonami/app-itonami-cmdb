export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cmdb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cmdb-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicmdb" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCmdb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Asset Ledger" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the itonami CMDB asset and dependency ledger, covering asset records, dependency edges, collection runs, priority scoring, and version drift detection." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cmdb-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssetRecord": "entityId",
  "DependencyEdge": "entityId",
  "CollectionRun": "entityId",
  "VersionDrift": "entityId",
  "PriorityRule": "entityId",
  "ParityCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-asset": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  },
  "compute-priority-score": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  },
  "detect-version-drift": {
    "objectType": "VersionDrift",
    "primaryKey": "entityId"
  },
  "run-parity-check": {
    "objectType": "ParityCheck",
    "primaryKey": "entityId"
  },
  "deactivate-asset": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
