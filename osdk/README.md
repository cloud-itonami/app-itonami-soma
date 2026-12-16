<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-soma — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-soma-v1`
- **Display Name**: Soma Forestry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `somaForestryOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `somaForestryOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ForestryStand` (PK: `standId`) — A mapped forest compartment containing marked trees, soil class, and harvest eligibility.
- `FellingPlan` (PK: `planId`) — Directional felling plan specifying fall lines, safety corridors, and tree-by-tree sequence.
- `TimberLog` (PK: `logId`) — A bucked timber log with species, dimensions, and extraction readiness.
- `ExtractionRoute` (PK: `routeId`) — A validated extraction route through the stand minimizing soil rutting and road damage.
- `HarvesterCell` (PK: `cellId`) — A robotics harvester unit operating within a forestry stand with state machine tracking.
- `DatomRecord` (PK: `datomId`) — An immutable datom attestation record binding actions to the Kotoba EA ledger.
