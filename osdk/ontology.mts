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
  description: "Common governed interface for cloud-itonami/app-itonami-atsurae under ADR-2608130100 and ADR-0093.",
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

export const objFeatureNode = defineObject({
  apiName: "FeatureNode",
  displayName: "Feature Node",
  pluralDisplayName: "Feature Nodes",
  description: "A single feature in the product-line feature model, typed as mandatory, optional, xor, or or, with structural constraints to other features.",
  primaryKeyPropertyApiName: "featureId",
  titlePropertyApiName: "featureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    featureId: str(),
    featureName: str(),
    featureType: str(),
    isPlatformFeature: bool(),
    featureLevel: int(),
    lastModified: ts(),
    variantId: str(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeatureConstraint = defineObject({
  apiName: "FeatureConstraint",
  displayName: "Feature Constraint",
  pluralDisplayName: "Feature Constraints",
  description: "A structural constraint between two features: requires, excludes, or binds a part to a feature selection.",
  primaryKeyPropertyApiName: "constraintId",
  titlePropertyApiName: "constraintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    constraintId: str(),
    constraintType: str(),
    constraintDescription: str(),
    isActive: bool(),
    featureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductVariant = defineObject({
  apiName: "ProductVariant",
  displayName: "Product Variant",
  pluralDisplayName: "Product Variants",
  description: "A valid configuration derived from the feature model, representing a configured-to-order product (誂え).",
  primaryKeyPropertyApiName: "variantId",
  titlePropertyApiName: "variantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    variantId: str(),
    variantName: str(),
    selectedFeatureCount: int(),
    isValid: bool(),
    derivedAt: ts(),
    variantBomId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBomComponent = defineObject({
  apiName: "BomComponent",
  displayName: "BOM Component",
  pluralDisplayName: "BOM Components",
  description: "A part or component that can be bound to a feature selection and composed into a variant's bill of materials.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    componentCategory: str(),
    unitCost: dbl(),
    isManufactured: bool(),
    variantBomId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVariantBom = defineObject({
  apiName: "VariantBom",
  displayName: "Variant BOM",
  pluralDisplayName: "Variant BOMs",
  description: "The composed bill of materials for a specific product variant, listing all components bound by the selected features.",
  primaryKeyPropertyApiName: "variantBomId",
  titlePropertyApiName: "variantBomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    variantBomId: str(),
    totalComponentCount: int(),
    totalCost: dbl(),
    composedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeatureModelSnapshot = defineObject({
  apiName: "FeatureModelSnapshot",
  displayName: "Feature Model Snapshot",
  pluralDisplayName: "Feature Model Snapshots",
  description: "An immutable snapshot of the feature model at a point in time, used for derivation and reporting.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotLabel: str(),
    totalFeatureCount: int(),
    validVariantCount: int(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeatureHasConstraint = defineLink({
  apiName: "featureHasConstraint",
  one: {
    object: objFeatureNode,
    metadata: {
      apiName: "constraints",
      displayName: "constraints",
      pluralDisplayName: "constraints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureConstraint,
    metadata: {
      apiName: "constrainedFeature",
      displayName: "constrainedFeature",
      pluralDisplayName: "constrainedFeature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "featureId",
});

export const linkVariantSelectsFeature = defineLink({
  apiName: "variantSelectsFeature",
  one: {
    object: objProductVariant,
    metadata: {
      apiName: "selectedFeatures",
      displayName: "selectedFeatures",
      pluralDisplayName: "selectedFeatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureNode,
    metadata: {
      apiName: "selectingVariant",
      displayName: "selectingVariant",
      pluralDisplayName: "selectingVariant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "variantId",
});

export const linkVariantBomContainsComponent = defineLink({
  apiName: "variantBomContainsComponent",
  one: {
    object: objVariantBom,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBomComponent,
    metadata: {
      apiName: "containingBom",
      displayName: "containingBom",
      pluralDisplayName: "containingBom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "variantBomId",
});

export const linkVariantBomBelongsToVariant = defineLink({
  apiName: "variantBomBelongsToVariant",
  one: {
    object: objVariantBom,
    metadata: {
      apiName: "bom",
      displayName: "bom",
      pluralDisplayName: "bom",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductVariant,
    metadata: {
      apiName: "bomVariant",
      displayName: "bomVariant",
      pluralDisplayName: "bomVariant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "variantBomId",
});

export const linkSnapshotCapturesFeature = defineLink({
  apiName: "snapshotCapturesFeature",
  one: {
    object: objFeatureModelSnapshot,
    metadata: {
      apiName: "capturedFeatures",
      displayName: "capturedFeatures",
      pluralDisplayName: "capturedFeatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureNode,
    metadata: {
      apiName: "capturingSnapshot",
      displayName: "capturingSnapshot",
      pluralDisplayName: "capturingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const actionDeriveValidVariant = defineCreateObjectAction({
  objectType: objProductVariant,
  apiName: "derive-valid-variant",
  displayName: "Derive Valid Variant",
  description: "Derive a new valid product variant from the feature model by selecting features that satisfy all active constraints.",
  status: "active",
  parameterConfiguration: {
    variantId: reqStr(),
    variantName: reqStr(),
    selectedFeatureCount: reqInt(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComposeVariantBom = defineCreateObjectAction({
  objectType: objVariantBom,
  apiName: "compose-variant-bom",
  displayName: "Compose Variant BOM",
  description: "Compose a bill of materials for a product variant by binding components to each selected feature.",
  status: "active",
  parameterConfiguration: {
    variantBomId: reqStr(),
    totalComponentCount: reqInt(),
    totalCost: reqDbl(),
    composedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureModelSnapshot = defineCreateObjectAction({
  objectType: objFeatureModelSnapshot,
  apiName: "capture-model-snapshot",
  displayName: "Capture Model Snapshot",
  description: "Capture an immutable snapshot of the current feature model state for derivation and reporting.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotLabel: reqStr(),
    totalFeatureCount: reqInt(),
    validVariantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateFeatureConstraint = defineCreateObjectAction({
  objectType: objFeatureConstraint,
  apiName: "validate-feature-constraint",
  displayName: "Validate Feature Constraint",
  description: "Validate that a feature constraint is structurally consistent with the current feature model topology.",
  status: "active",
  parameterConfiguration: {
    constraintId: reqStr(),
    constraintType: reqStr(),
    constraintDescription: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBomComponent = defineCreateObjectAction({
  objectType: objBomComponent,
  apiName: "register-bom-component",
  displayName: "Register BOM Component",
  description: "Register a new component into the parts catalog for binding to feature selections.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    componentCategory: reqStr(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
