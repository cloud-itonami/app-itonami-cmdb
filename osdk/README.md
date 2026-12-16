<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cmdb — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cmdb-v1`
- **Display Name**: Itonami CMDB Asset Ledger
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cmdbAssetLedgerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cmdbAssetLedgerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AssetRecord` (PK: `entityId`) — A managed IT asset (endpoint, server, cloud resource, SaaS app, or data store) tracked in the CMDB ledger.
- `DependencyEdge` (PK: `edgeId`) — A directed edge representing a dependency relationship between two assets in the CMDB graph.
- `VersionDrift` (PK: `driftId`) — A detected version difference between two consecutive collection runs for an asset.
- `PriorityRule` (PK: `ruleId`) — A rule defining how priority scores are computed for assets based on dependency weights and business context.
- `CollectionRun` (PK: `runId`) — A single host data collection execution that produces asset records, gaps, and drift comparisons.
- `ParityCheck` (PK: `checkId`) — A verification record confirming that guest and adapter implementations produce identical results for a given computation.
