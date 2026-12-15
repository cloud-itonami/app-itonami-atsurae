export const REPO_FULL_NAME = "cloud-itonami/app-itonami-atsurae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-atsurae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.atsuraeple" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAtsurae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Atsurae Product-Line Feature Model" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the atsurae PLE layer: a feature model of mandatory/optional/xor/or features with requires/excludes constraints, from which valid variants are derived and each variant's BOM is composed f" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/atsurae-ple-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FeatureNode": "featureId",
  "FeatureConstraint": "constraintId",
  "ProductVariant": "variantId",
  "BomComponent": "componentId",
  "VariantBom": "variantBomId",
  "FeatureModelSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "derive-valid-variant": {
    "objectType": "ProductVariant",
    "primaryKey": "variantId"
  },
  "compose-variant-bom": {
    "objectType": "VariantBom",
    "primaryKey": "variantBomId"
  },
  "capture-model-snapshot": {
    "objectType": "FeatureModelSnapshot",
    "primaryKey": "snapshotId"
  },
  "validate-feature-constraint": {
    "objectType": "FeatureConstraint",
    "primaryKey": "constraintId"
  },
  "register-bom-component": {
    "objectType": "BomComponent",
    "primaryKey": "componentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
