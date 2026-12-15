export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ictoperationsisco3511" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3511" as const;
export const ONTOLOGY_DISPLAY_NAME = "ICT Operations Technician Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3511 ICT Operations Technicians covering incident intake, SLA compliance, certification coverage, and advisory governance decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ict-operations-isco-3511-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncidentTicket": "entityId",
  "TechnicianProfile": "entityId",
  "SystemRegistry": "entityId",
  "AdvisoryRecord": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-incident-ticket": {
    "objectType": "IncidentTicket",
    "primaryKey": "entityId"
  },
  "assign-technician-to-incident": {
    "objectType": "IncidentTicket",
    "primaryKey": "entityId"
  },
  "generate-advisory-record": {
    "objectType": "AdvisoryRecord",
    "primaryKey": "entityId"
  },
  "govern-advisory-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
