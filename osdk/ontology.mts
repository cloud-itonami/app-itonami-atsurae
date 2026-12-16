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

export const objFeatureNode = defineObject({
  apiName: "FeatureNode",
  displayName: "Feature Node",
  pluralDisplayName: "Feature Nodes",
  description: "A single feature in the product-line feature model tree, carrying selection semantics (mandatory, optional, xor, or) and structural constraints.",
  primaryKeyPropertyApiName: "featureNodeId",
  titlePropertyApiName: "featureNodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    featureNodeId: str(),
    featureName: str(),
    selectionType: str(),
    isRoot: bool(),
    depth: int(),
    lastModified: ts(),
    snapshotId: str(),
    variantId: str(),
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

export const objFeatureConstraint = defineObject({
  apiName: "FeatureConstraint",
  displayName: "Feature Constraint",
  pluralDisplayName: "Feature Constraints",
  description: "A structural constraint between feature nodes (requires, excludes, binds) that governs valid variant derivation.",
  primaryKeyPropertyApiName: "constraintId",
  titlePropertyApiName: "constraintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    constraintId: str(),
    constraintType: str(),
    sourceFeatureId: str(),
    targetFeatureId: str(),
    isSatisfied: bool(),
    featureNodeId: str(),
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

export const objFeatureModelSnapshot = defineObject({
  apiName: "FeatureModelSnapshot",
  displayName: "Feature Model Snapshot",
  pluralDisplayName: "Feature Model Snapshots",
  description: "An immutable point-in-time capture of the entire feature model tree and its constraint graph.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    capturedAt: ts(),
    totalFeatureCount: int(),
    totalConstraintCount: int(),
    validVariantCount: int(),
    snapshotDigest: str(),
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

export const objProductVariant = defineObject({
  apiName: "ProductVariant",
  displayName: "Product Variant",
  pluralDisplayName: "Product Variants",
  description: "A valid configured-to-order product variant derived from the feature model, representing a specific selection of features.",
  primaryKeyPropertyApiName: "variantId",
  titlePropertyApiName: "variantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    variantId: str(),
    variantName: str(),
    selectedFeatureIds: str(),
    platformTier: str(),
    isDerivable: bool(),
    derivedAt: ts(),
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

export const objBomComponent = defineObject({
  apiName: "BomComponent",
  displayName: "BOM Component",
  pluralDisplayName: "BOM Components",
  description: "A single component entry in a bill of materials, bound to a feature selection and carrying manufacturing metadata.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    partNumber: str(),
    quantity: int(),
    unitCost: dbl(),
    isRegistered: bool(),
    variantBomId: str(),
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

export const objVariantBom = defineObject({
  apiName: "VariantBom",
  displayName: "Variant BOM",
  pluralDisplayName: "Variant BOMs",
  description: "A composed bill of materials for a specific product variant, aggregating all components bound by the variant's feature selections.",
  primaryKeyPropertyApiName: "variantBomId",
  titlePropertyApiName: "variantBomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    variantBomId: str(),
    variantId: str(),
    totalComponentCount: int(),
    totalCost: dbl(),
    composedAt: ts(),
    isComplete: bool(),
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

export const linkFeatureNodeHasConstraint = defineLink({
  apiName: "featureNodeHasConstraint",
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
      apiName: "sourceFeature",
      displayName: "sourceFeature",
      pluralDisplayName: "sourceFeature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "featureNodeId",
});

export const linkFeatureModelSnapshotCaptures = defineLink({
  apiName: "featureModelSnapshotCaptures",
  one: {
    object: objFeatureModelSnapshot,
    metadata: {
      apiName: "capturedNodes",
      displayName: "capturedNodes",
      pluralDisplayName: "capturedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureNode,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkProductVariantSelectsFeature = defineLink({
  apiName: "productVariantSelectsFeature",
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

export const linkProductVariantHasBom = defineLink({
  apiName: "productVariantHasBom",
  one: {
    object: objProductVariant,
    metadata: {
      apiName: "bomRecords",
      displayName: "bomRecords",
      pluralDisplayName: "bomRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVariantBom,
    metadata: {
      apiName: "parentVariant",
      displayName: "parentVariant",
      pluralDisplayName: "parentVariant",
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
      apiName: "parentBom",
      displayName: "parentBom",
      pluralDisplayName: "parentBom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "variantBomId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "atsuraeProductLineEngineeringToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "atsuraeProductLineEngineeringGovernedRecords",
      displayName: "atsuraeProductLineEngineeringGovernedRecords",
      pluralDisplayName: "atsuraeProductLineEngineeringGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureNode,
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
  apiName: "atsuraeProductLineEngineeringToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "atsuraeProductLineEngineeringDomainItems",
      displayName: "atsuraeProductLineEngineeringDomainItems",
      pluralDisplayName: "atsuraeProductLineEngineeringDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCaptureModelSnapshot = defineCreateObjectAction({
  objectType: objFeatureModelSnapshot,
  apiName: "capture-model-snapshot",
  displayName: "Capture Model Snapshot",
  description: "Creates an immutable snapshot of the current feature model tree and constraint graph, computing total counts and a content digest.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    totalFeatureCount: reqInt(),
    totalConstraintCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveValidVariant = defineCreateObjectAction({
  objectType: objProductVariant,
  apiName: "derive-valid-variant",
  displayName: "Derive Valid Variant",
  description: "Derives a new valid product variant from the feature model by selecting features that satisfy all structural constraints, and links it to the selected feature nodes.",
  status: "active",
  parameterConfiguration: {
    variantId: reqStr(),
    variantName: reqStr(),
    selectedFeatureIds: reqStr(),
    platformTier: reqStr(),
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
  description: "Composes a bill of materials for a given product variant by resolving all components bound to the variant's selected features.",
  status: "active",
  parameterConfiguration: {
    variantBomId: reqStr(),
    variantId: reqStr(),
    totalComponentCount: reqInt(),
    totalCost: reqDbl(),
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
  description: "Registers a new component in the BOM catalog with part number, quantity, and unit cost metadata.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    partNumber: reqStr(),
    quantity: reqInt(),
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
  description: "Validates whether a feature constraint is satisfied given the current feature selections, updating the isSatisfied flag and validation digest.",
  status: "active",
  parameterConfiguration: {
    constraintId: reqStr(),
    constraintType: reqStr(),
    sourceFeatureId: reqStr(),
    targetFeatureId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
