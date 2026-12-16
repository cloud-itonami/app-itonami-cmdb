export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cmdb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cmdb-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cmdbassetledger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCmdb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami CMDB Asset Ledger" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking IT assets, their dependencies, version drift, and priority scoring across endpoints, servers, cloud, SaaS, and data sources." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "cmdbAssetLedgerToRepositoryAnchor",
    "fromObject": "AssetRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "cmdbAssetLedgerToCanonicalParent",
    "fromObject": "AssetRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/cmdb-asset-ledger-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssetRecord": "entityId",
  "DependencyEdge": "edgeId",
  "VersionDrift": "driftId",
  "PriorityRule": "ruleId",
  "CollectionRun": "runId",
  "ParityCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "register-asset": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  },
  "deactivate-asset": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  },
  "compute-priority-score": {
    "objectType": "AssetRecord",
    "primaryKey": "entityId"
  },
  "detect-version-drift": {
    "objectType": "VersionDrift",
    "primaryKey": "driftId"
  },
  "run-parity-check": {
    "objectType": "ParityCheck",
    "primaryKey": "checkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
