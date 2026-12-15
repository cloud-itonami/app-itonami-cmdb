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
  description: "Common governed interface for cloud-itonami/app-itonami-cmdb under ADR-2608130100 and ADR-0093.",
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

export const objAssetRecord = defineObject({
  apiName: "AssetRecord",
  displayName: "Asset Record",
  pluralDisplayName: "Asset Records",
  description: "A managed IT asset (endpoint, server, cloud resource, SaaS, or data store) tracked in the ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetKind: str(),
    priorityScore: dbl(),
    lastCollectedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed dependency relationship between two assets in the ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceAssetId: str(),
    targetAssetId: str(),
    dependencyType: str(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single host data collection execution that produces raw records for diffing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStartedAt: ts(),
    runCompletedAt: ts(),
    recordCount: int(),
    gapCount: int(),
    isRemoteShared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVersionDrift = defineObject({
  apiName: "VersionDrift",
  displayName: "Version Drift",
  pluralDisplayName: "Version Drifts",
  description: "A detected change between two consecutive collection runs for a specific asset (software added, removed, or modified).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetId: str(),
    driftType: str(),
    previousVersion: str(),
    currentVersion: str(),
    detectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriorityRule = defineObject({
  apiName: "PriorityRule",
  displayName: "Priority Rule",
  pluralDisplayName: "Priority Rules",
  description: "A rule used by the decision core to compute asset priority scores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    weight: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParityCheck = defineObject({
  apiName: "ParityCheck",
  displayName: "Parity Check",
  pluralDisplayName: "Parity Checks",
  description: "A verification record confirming that guest and adapter computations produce identical results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fixtureId: str(),
    guestResult: str(),
    adapterResult: str(),
    isPassing: bool(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetHasDependency = defineLink({
  apiName: "assetHasDependency",
  one: {
    object: objAssetRecord,
    metadata: {
      apiName: "dependencyEdges",
      displayName: "dependencyEdges",
      pluralDisplayName: "dependencyEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEdge,
    metadata: {
      apiName: "sourceAsset",
      displayName: "sourceAsset",
      pluralDisplayName: "sourceAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionRunProducedDrift = defineLink({
  apiName: "collectionRunProducedDrift",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "driftRecords",
      displayName: "driftRecords",
      pluralDisplayName: "driftRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVersionDrift,
    metadata: {
      apiName: "originatingRun",
      displayName: "originatingRun",
      pluralDisplayName: "originatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssetScoredByRule = defineLink({
  apiName: "assetScoredByRule",
  one: {
    object: objAssetRecord,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriorityRule,
    metadata: {
      apiName: "scoredAsset",
      displayName: "scoredAsset",
      pluralDisplayName: "scoredAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDriftAffectsAsset = defineLink({
  apiName: "driftAffectsAsset",
  one: {
    object: objVersionDrift,
    metadata: {
      apiName: "relatedDrifts",
      displayName: "relatedDrifts",
      pluralDisplayName: "relatedDrifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
    metadata: {
      apiName: "affectedAsset",
      displayName: "affectedAsset",
      pluralDisplayName: "affectedAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParityCheckValidatesRun = defineLink({
  apiName: "parityCheckValidatesRun",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "parityChecks",
      displayName: "parityChecks",
      pluralDisplayName: "parityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParityCheck,
    metadata: {
      apiName: "validatedRun",
      displayName: "validatedRun",
      pluralDisplayName: "validatedRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAsset = defineCreateObjectAction({
  objectType: objAssetRecord,
  apiName: "register-asset",
  displayName: "Register Asset",
  description: "Create a new asset record in the ledger from a collection output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetKind: reqStr(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputePriorityScore = defineCreateObjectAction({
  objectType: objAssetRecord,
  apiName: "compute-priority-score",
  displayName: "Compute Priority Score",
  description: "Recompute the priority score for an asset using active priority rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetKind: reqStr(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectVersionDrift = defineCreateObjectAction({
  objectType: objVersionDrift,
  apiName: "detect-version-drift",
  displayName: "Detect Version Drift",
  description: "Compare two consecutive collection runs and emit drift records for changed assets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetId: reqStr(),
    driftType: reqStr(),
    previousVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunParityCheck = defineCreateObjectAction({
  objectType: objParityCheck,
  apiName: "run-parity-check",
  displayName: "Run Parity Check",
  description: "Execute a parity fixture row and record whether guest and adapter results match.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fixtureId: reqStr(),
    guestResult: reqStr(),
    adapterResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateAsset = defineCreateObjectAction({
  objectType: objAssetRecord,
  apiName: "deactivate-asset",
  displayName: "Deactivate Asset",
  description: "Mark an asset as inactive when it is decommissioned or removed from the ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetKind: reqStr(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
