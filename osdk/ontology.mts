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

export const objAssetRecord = defineObject({
  apiName: "AssetRecord",
  displayName: "Asset Record",
  pluralDisplayName: "Asset Records",
  description: "A managed IT asset (endpoint, server, cloud resource, SaaS app, or data store) tracked in the CMDB ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetCategory: str(),
    priorityScore: dbl(),
    isActive: bool(),
    lastCollectedAt: ts(),
    softwareVersion: str(),
    runId: str(),
    ruleId: str(),
    checkId: str(),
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

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed edge representing a dependency relationship between two assets in the CMDB graph.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    dependencyType: str(),
    criticality: dbl(),
    isBidirectional: bool(),
    discoveredAt: ts(),
    entityId: str(),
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

export const objVersionDrift = defineObject({
  apiName: "VersionDrift",
  displayName: "Version Drift",
  pluralDisplayName: "Version Drifts",
  description: "A detected version difference between two consecutive collection runs for an asset.",
  primaryKeyPropertyApiName: "driftId",
  titlePropertyApiName: "driftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    driftId: str(),
    previousVersion: str(),
    currentVersion: str(),
    driftType: str(),
    detectedAt: ts(),
    isResolved: bool(),
    entityId: str(),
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

export const objPriorityRule = defineObject({
  apiName: "PriorityRule",
  displayName: "Priority Rule",
  pluralDisplayName: "Priority Rules",
  description: "A rule defining how priority scores are computed for assets based on dependency weights and business context.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    weightFactor: dbl(),
    isActive: bool(),
    appliedAt: ts(),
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

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single host data collection execution that produces asset records, gaps, and drift comparisons.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    assetCount: int(),
    gapCount: int(),
    isSuccessful: bool(),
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

export const objParityCheck = defineObject({
  apiName: "ParityCheck",
  displayName: "Parity Check",
  pluralDisplayName: "Parity Checks",
  description: "A verification record confirming that guest and adapter implementations produce identical results for a given computation.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    functionName: str(),
    guestResultDigest: str(),
    adapterResultDigest: str(),
    isParityPass: bool(),
    checkedAt: ts(),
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

export const linkAssetHasDependency = defineLink({
  apiName: "assetHasDependency",
  one: {
    object: objAssetRecord,
    metadata: {
      apiName: "outgoingDependencies",
      displayName: "outgoingDependencies",
      pluralDisplayName: "outgoingDependencies",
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

export const linkAssetHasVersionDrift = defineLink({
  apiName: "assetHasVersionDrift",
  one: {
    object: objAssetRecord,
    metadata: {
      apiName: "versionDrifts",
      displayName: "versionDrifts",
      pluralDisplayName: "versionDrifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVersionDrift,
    metadata: {
      apiName: "affectedAsset",
      displayName: "affectedAsset",
      pluralDisplayName: "affectedAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionRunProducedAsset = defineLink({
  apiName: "collectionRunProducedAsset",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "collectedAssets",
      displayName: "collectedAssets",
      pluralDisplayName: "collectedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
    metadata: {
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPriorityRuleAppliedToAsset = defineLink({
  apiName: "priorityRuleAppliedToAsset",
  one: {
    object: objPriorityRule,
    metadata: {
      apiName: "scoredAssets",
      displayName: "scoredAssets",
      pluralDisplayName: "scoredAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
    metadata: {
      apiName: "appliedRule",
      displayName: "appliedRule",
      pluralDisplayName: "appliedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkParityCheckVerifiesFunction = defineLink({
  apiName: "parityCheckVerifiesFunction",
  one: {
    object: objParityCheck,
    metadata: {
      apiName: "verifiedAssets",
      displayName: "verifiedAssets",
      pluralDisplayName: "verifiedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
    metadata: {
      apiName: "checkSubject",
      displayName: "checkSubject",
      pluralDisplayName: "checkSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cmdbAssetLedgerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cmdbAssetLedgerGovernedRecords",
      displayName: "cmdbAssetLedgerGovernedRecords",
      pluralDisplayName: "cmdbAssetLedgerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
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
  apiName: "cmdbAssetLedgerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cmdbAssetLedgerDomainItems",
      displayName: "cmdbAssetLedgerDomainItems",
      pluralDisplayName: "cmdbAssetLedgerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAsset = defineCreateObjectAction({
  objectType: objAssetRecord,
  apiName: "register-asset",
  displayName: "Register Asset",
  description: "Create a new asset record in the CMDB ledger from a host collection output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetCategory: reqStr(),
    priorityScore: reqDbl(),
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
  description: "Mark an asset as inactive, removing it from active dependency tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetCategory: reqStr(),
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
  description: "Recalculate the priority score for an asset based on its dependency edges and active priority rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetCategory: reqStr(),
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
  description: "Compare consecutive collection runs and emit version drift records for software additions, removals, and changes.",
  status: "active",
  parameterConfiguration: {
    driftId: reqStr(),
    previousVersion: reqStr(),
    currentVersion: reqStr(),
    driftType: reqStr(),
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
  description: "Execute a parity verification between guest and adapter implementations for a pure computation function.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    functionName: reqStr(),
    guestResultDigest: reqStr(),
    adapterResultDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
