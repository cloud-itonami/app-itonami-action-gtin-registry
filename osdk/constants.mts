export const REPO_FULL_NAME = "cloud-itonami/app-itonami-action-gtin-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-action-gtin-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actiongtinregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActionGtinRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed Product-Identity Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governed GTIN/JAN/UPC/EAN trade-item identity registration, normalization, quality review, and catalog publication workflows." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "actionGtinRegistryToRepositoryAnchor",
    "fromObject": "TradeItemIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "actionGtinRegistryToCanonicalParent",
    "fromObject": "TradeItemIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/action-gtin-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeItemIdentity": "entityId",
  "BrandRegistryEntry": "entityId",
  "ProductCatalogEntry": "entityId",
  "QualityReviewRecord": "entityId",
  "CoverageSnapshot": "entityId",
  "IdentifierRegistryActor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-trade-item-identity": {
    "objectType": "TradeItemIdentity",
    "primaryKey": "entityId"
  },
  "publish-catalog-entry": {
    "objectType": "ProductCatalogEntry",
    "primaryKey": "entityId"
  },
  "submit-quality-review": {
    "objectType": "QualityReviewRecord",
    "primaryKey": "entityId"
  },
  "deactivate-brand-registration": {
    "objectType": "BrandRegistryEntry",
    "primaryKey": "entityId"
  },
  "capture-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
