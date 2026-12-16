<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-atsurae — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-atsurae-v1`
- **Display Name**: Atsurae PLE Feature Model
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `atsuraeProductLineEngineeringToRepositoryAnchor` -> `gov.RepositoryAnchor`, `atsuraeProductLineEngineeringToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FeatureNode` (PK: `featureNodeId`) — A single feature in the product-line feature model tree, carrying selection semantics (mandatory, optional, xor, or) and structural constraints.
- `FeatureConstraint` (PK: `constraintId`) — A structural constraint between feature nodes (requires, excludes, binds) that governs valid variant derivation.
- `FeatureModelSnapshot` (PK: `snapshotId`) — An immutable point-in-time capture of the entire feature model tree and its constraint graph.
- `ProductVariant` (PK: `variantId`) — A valid configured-to-order product variant derived from the feature model, representing a specific selection of features.
- `BomComponent` (PK: `componentId`) — A single component entry in a bill of materials, bound to a feature selection and carrying manufacturing metadata.
- `VariantBom` (PK: `variantBomId`) — A composed bill of materials for a specific product variant, aggregating all components bound by the variant's feature selections.
