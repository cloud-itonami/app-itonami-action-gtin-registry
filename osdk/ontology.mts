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
  description: "Common governed interface for cloud-itonami/app-itonami-action-gtin-registry under ADR-2608130100 and ADR-0093.",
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

export const objTradeItemIdentity = defineObject({
  apiName: "TradeItemIdentity",
  displayName: "Trade Item Identity",
  pluralDisplayName: "Trade Item Identitys",
  description: "A governed GTIN/JAN/UPC/EAN identifier record representing a single trade-item identity within the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtinCode: str(),
    identifierFormat: str(),
    registrationStatus: str(),
    normalizedChecksum: str(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandRegistryEntry = defineObject({
  apiName: "BrandRegistryEntry",
  displayName: "Brand Registry Entry",
  pluralDisplayName: "Brand Registry Entrys",
  description: "A registered brand entity that owns or is associated with one or more trade-item identities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    brandName: str(),
    brandOwnerEntityId: str(),
    gs1CompanyPrefix: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductCatalogEntry = defineObject({
  apiName: "ProductCatalogEntry",
  displayName: "Product Catalog Entry",
  pluralDisplayName: "Product Catalog Entrys",
  description: "A catalog-level product record that aggregates trade-item identities under a brand and category taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    categoryCode: str(),
    catalogVersion: int(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityReviewRecord = defineObject({
  apiName: "QualityReviewRecord",
  displayName: "Quality Review Record",
  pluralDisplayName: "Quality Review Records",
  description: "A quality-assurance review artifact that tracks the validation and approval state of a trade-item identity submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScore: dbl(),
    reviewVerdict: str(),
    reviewerNotes: str(),
    reviewCompletedAt: ts(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierRegistryActor = defineObject({
  apiName: "IdentifierRegistryActor",
  displayName: "Identifier Registry Actor",
  pluralDisplayName: "Identifier Registry Actors",
  description: "The governed actor entity that owns and orchestrates registration, normalization, and publication workflows for trade-item identities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    actorName: str(),
    placementTier: str(),
    isOperational: bool(),
    lastHeartbeatAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "An immutable point-in-time snapshot measuring registry coverage across brands, categories, and identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalIdentifiers: int(),
    publishedRatio: dbl(),
    activeBrandCount: int(),
    coverageByCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBrandOwnsTradeItemIdentity = defineLink({
  apiName: "brandOwnsTradeItemIdentity",
  one: {
    object: objBrandRegistryEntry,
    metadata: {
      apiName: "tradeItemIdentities",
      displayName: "tradeItemIdentities",
      pluralDisplayName: "tradeItemIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "owningBrand",
      displayName: "owningBrand",
      pluralDisplayName: "owningBrand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryContainsTradeItemIdentity = defineLink({
  apiName: "catalogEntryContainsTradeItemIdentity",
  one: {
    object: objProductCatalogEntry,
    metadata: {
      apiName: "tradeItemIdentities",
      displayName: "tradeItemIdentities",
      pluralDisplayName: "tradeItemIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityReviewForTradeItemIdentity = defineLink({
  apiName: "qualityReviewForTradeItemIdentity",
  one: {
    object: objQualityReviewRecord,
    metadata: {
      apiName: "reviewedTradeItemIdentity",
      displayName: "reviewedTradeItemIdentity",
      pluralDisplayName: "reviewedTradeItemIdentity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "qualityReviews",
      displayName: "qualityReviews",
      pluralDisplayName: "qualityReviews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorOperatesRegistry = defineLink({
  apiName: "actorOperatesRegistry",
  one: {
    object: objIdentifierRegistryActor,
    metadata: {
      apiName: "managedTradeItemIdentities",
      displayName: "managedTradeItemIdentities",
      pluralDisplayName: "managedTradeItemIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItemIdentity,
    metadata: {
      apiName: "operatingActor",
      displayName: "operatingActor",
      pluralDisplayName: "operatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversBrandRegistry = defineLink({
  apiName: "snapshotCoversBrandRegistry",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "coveredBrandEntries",
      displayName: "coveredBrandEntries",
      pluralDisplayName: "coveredBrandEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandRegistryEntry,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTradeItemIdentity = defineCreateObjectAction({
  objectType: objTradeItemIdentity,
  apiName: "register-trade-item-identity",
  displayName: "Register Trade Item Identity",
  description: "Creates a new trade-item identity record in draft status, validates the GTIN checksum, and associates it with a brand registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtinCode: reqStr(),
    identifierFormat: reqStr(),
    registrationStatus: reqStr(),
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
  description: "Initiates or completes a quality review for a trade-item identity, computing the review score and recording the verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScore: reqDbl(),
    reviewVerdict: reqStr(),
    reviewerNotes: reqStr(),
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
  description: "Marks a product catalog entry as published, incrementing its version and propagating to downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    categoryCode: reqStr(),
    catalogVersion: reqInt(),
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
  description: "Sets a brand registry entry to inactive status, preventing new trade-item identity associations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    brandOwnerEntityId: reqStr(),
    gs1CompanyPrefix: reqStr(),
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
  description: "Generates an immutable point-in-time snapshot of registry coverage metrics across all active brands and identifiers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalIdentifiers: reqInt(),
    publishedRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
