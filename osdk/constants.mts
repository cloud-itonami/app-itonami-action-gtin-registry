export const REPO_FULL_NAME = "cloud-itonami/app-itonami-action-gtin-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-action-gtin-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actiongtinregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActionGtinRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed Product-Identity Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governed GTIN/JAN/UPC/EAN trade-item identity registration, normalization, quality review, and publication workflows within the Itonami commerce platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "IdentifierRegistryActor": "entityId",
  "CoverageSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-trade-item-identity": {
    "objectType": "TradeItemIdentity",
    "primaryKey": "entityId"
  },
  "submit-quality-review": {
    "objectType": "QualityReviewRecord",
    "primaryKey": "entityId"
  },
  "publish-catalog-entry": {
    "objectType": "ProductCatalogEntry",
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
