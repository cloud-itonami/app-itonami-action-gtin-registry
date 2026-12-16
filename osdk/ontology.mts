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

export const objTradeItemIdentity = defineObject({
  apiName: "TradeItemIdentity",
  displayName: "Trade Item Identity",
  pluralDisplayName: "Trade Item Identitys",
  description: "A governed GTIN/JAN/UPC/EAN identifier record with normalization state and registry lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtinCode: str(),
    identifierFormat: str(),
    normalizedAt: ts(),
    registrationStatus: str(),
    isValidated: bool(),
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

export const objBrandRegistryEntry = defineObject({
  apiName: "BrandRegistryEntry",
  displayName: "Brand Registry Entry",
  pluralDisplayName: "Brand Registry Entrys",
  description: "A brand-level registration record linking trade-item identities to a brand owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    brandName: str(),
    brandOwnerCode: str(),
    registrationDate: ts(),
    isActive: bool(),
    deactivationReason: str(),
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

export const objProductCatalogEntry = defineObject({
  apiName: "ProductCatalogEntry",
  displayName: "Product Catalog Entry",
  pluralDisplayName: "Product Catalog Entrys",
  description: "A published catalog entry representing a trade item identity in the product catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogCategory: str(),
    publishedAt: ts(),
    publicationVersion: int(),
    isPublished: bool(),
    sourceAdapter: str(),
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

export const objQualityReviewRecord = defineObject({
  apiName: "QualityReviewRecord",
  displayName: "Quality Review Record",
  pluralDisplayName: "Quality Review Records",
  description: "A quality review record for a trade-item identity submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStatus: str(),
    reviewerId: str(),
    reviewTimestamp: ts(),
    qualityScore: dbl(),
    reviewNotes: str(),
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

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "A point-in-time snapshot of registry coverage metrics across identifiers and catalog entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    totalIdentifiers: int(),
    publishedEntries: int(),
    coverageRatio: dbl(),
    pendingReviews: int(),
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

export const objIdentifierRegistryActor = defineObject({
  apiName: "IdentifierRegistryActor",
  displayName: "Identifier Registry Actor",
  pluralDisplayName: "Identifier Registry Actors",
  description: "The governed actor responsible for registration, normalization, and lifecycle management of trade-item identities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    lastActiveAt: ts(),
    statusLabel: str(),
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

export const linkTradeItemHasBrand = defineLink({
  apiName: "tradeItemHasBrand",
  one: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "tradeItemIds",
      displayName: "tradeItemIds",
      pluralDisplayName: "tradeItemIds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandRegistryEntry,
    metadata: {
      apiName: "brandEntry",
      displayName: "brandEntry",
      pluralDisplayName: "brandEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeItemHasCatalogEntry = defineLink({
  apiName: "tradeItemHasCatalogEntry",
  one: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductCatalogEntry,
    metadata: {
      apiName: "tradeItem",
      displayName: "tradeItem",
      pluralDisplayName: "tradeItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeItemHasQualityReview = defineLink({
  apiName: "tradeItemHasQualityReview",
  one: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "qualityReviews",
      displayName: "qualityReviews",
      pluralDisplayName: "qualityReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityReviewRecord,
    metadata: {
      apiName: "tradeItem",
      displayName: "tradeItem",
      pluralDisplayName: "tradeItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryBelongsToBrand = defineLink({
  apiName: "catalogEntryBelongsToBrand",
  one: {
    object: objProductCatalogEntry,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandRegistryEntry,
    metadata: {
      apiName: "brandEntryRef4",
      displayName: "brandEntryRef4",
      pluralDisplayName: "brandEntryRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManagesTradeItem = defineLink({
  apiName: "actorManagesTradeItem",
  one: {
    object: objIdentifierRegistryActor,
    metadata: {
      apiName: "managedTradeItems",
      displayName: "managedTradeItems",
      pluralDisplayName: "managedTradeItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "managingActor",
      displayName: "managingActor",
      pluralDisplayName: "managingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "actionGtinRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "actionGtinRegistryGovernedRecords",
      displayName: "actionGtinRegistryGovernedRecords",
      pluralDisplayName: "actionGtinRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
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
  apiName: "actionGtinRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "actionGtinRegistryDomainItems",
      displayName: "actionGtinRegistryDomainItems",
      pluralDisplayName: "actionGtinRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterTradeItemIdentity = defineCreateObjectAction({
  objectType: objTradeItemIdentity,
  apiName: "register-trade-item-identity",
  displayName: "Register Trade Item Identity",
  description: "Registers a new GTIN/JAN/UPC/EAN trade-item identity with normalization and validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtinCode: reqStr(),
    identifierFormat: reqStr(),
    normalizedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCatalogEntry = defineCreateObjectAction({
  objectType: objProductCatalogEntry,
  apiName: "publish-catalog-entry",
  displayName: "Publish Catalog Entry",
  description: "Publishes a product catalog entry from a validated trade-item identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogCategory: reqStr(),
    publishedAt: reqTs(),
    publicationVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitQualityReview = defineCreateObjectAction({
  objectType: objQualityReviewRecord,
  apiName: "submit-quality-review",
  displayName: "Submit Quality Review",
  description: "Submits a quality review for a trade-item identity with scoring and notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewerId: reqStr(),
    reviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateBrandRegistration = defineCreateObjectAction({
  objectType: objBrandRegistryEntry,
  apiName: "deactivate-brand-registration",
  displayName: "Deactivate Brand Registration",
  description: "Deactivates an active brand registry entry with a recorded reason.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    brandOwnerCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageSnapshot,
  apiName: "capture-coverage-snapshot",
  displayName: "Capture Coverage Snapshot",
  description: "Captures a point-in-time coverage snapshot of registry metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    totalIdentifiers: reqInt(),
    publishedEntries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
