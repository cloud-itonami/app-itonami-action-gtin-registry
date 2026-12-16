<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-action-gtin-registry — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-action-gtin-registry-v1`
- **Display Name**: Governed Product-Identity Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `actionGtinRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `actionGtinRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TradeItemIdentity` (PK: `entityId`) — A governed GTIN/JAN/UPC/EAN identifier record with normalization state and registry lifecycle.
- `BrandRegistryEntry` (PK: `entityId`) — A brand-level registration record linking trade-item identities to a brand owner.
- `ProductCatalogEntry` (PK: `entityId`) — A published catalog entry representing a trade item identity in the product catalog.
- `QualityReviewRecord` (PK: `entityId`) — A quality review record for a trade-item identity submission.
- `CoverageSnapshot` (PK: `entityId`) — A point-in-time snapshot of registry coverage metrics across identifiers and catalog entries.
- `IdentifierRegistryActor` (PK: `entityId`) — The governed actor responsible for registration, normalization, and lifecycle management of trade-item identities.
