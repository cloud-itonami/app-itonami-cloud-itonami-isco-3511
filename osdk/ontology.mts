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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3511 under ADR-2608130100 and ADR-0093.",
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

export const objIncidentTicket = defineObject({
  apiName: "IncidentTicket",
  displayName: "Incident Ticket",
  pluralDisplayName: "Incident Tickets",
  description: "An ICT operations incident requiring technician response, tracked against SLA ceilings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ticketCode: str(),
    severityLevel: int(),
    reportedAt: ts(),
    slaCeilingMinutes: int(),
    isOpen: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianProfile = defineObject({
  apiName: "TechnicianProfile",
  displayName: "Technician Profile",
  pluralDisplayName: "Technician Profiles",
  description: "Registered ICT operations technician with certification and identity records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    certificationSet: str(),
    identityHash: str(),
    activeSince: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemRegistry = defineObject({
  apiName: "SystemRegistry",
  displayName: "System Registry",
  pluralDisplayName: "System Registrys",
  description: "ICT system under operations management with registered SLA and certification requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    requiredCertifications: str(),
    registeredSlaCeiling: int(),
    lastAuditedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecord = defineObject({
  apiName: "AdvisoryRecord",
  displayName: "Advisory Record",
  pluralDisplayName: "Advisory Records",
  description: "An advisory output from the langgraph intake-advise pipeline for a given incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedResponseMinutes: int(),
    recommendedTechnicianId: str(),
    confidenceScore: dbl(),
    generatedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A commit or hold decision produced by the governor node in the langgraph StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    humanApprovalRequired: bool(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable append-only record in the audit ledger for traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionRef: str(),
    actorIdentityHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    checksum: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidentAssignedToTechnician = defineLink({
  apiName: "incidentAssignedToTechnician",
  one: {
    object: objIncidentTicket,
    metadata: {
      apiName: "assignedTechnician",
      displayName: "assignedTechnician",
      pluralDisplayName: "assignedTechnician",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "assignedIncidents",
      displayName: "assignedIncidents",
      pluralDisplayName: "assignedIncidents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentBelongsToSystem = defineLink({
  apiName: "incidentBelongsToSystem",
  one: {
    object: objIncidentTicket,
    metadata: {
      apiName: "relatedSystem",
      displayName: "relatedSystem",
      pluralDisplayName: "relatedSystem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemRegistry,
    metadata: {
      apiName: "relatedIncidents",
      displayName: "relatedIncidents",
      pluralDisplayName: "relatedIncidents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryForIncident = defineLink({
  apiName: "advisoryForIncident",
  one: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "advisoryIncident",
      displayName: "advisoryIncident",
      pluralDisplayName: "advisoryIncident",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentTicket,
    metadata: {
      apiName: "advisories",
      displayName: "advisories",
      pluralDisplayName: "advisories",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionForAdvisory = defineLink({
  apiName: "governanceDecisionForAdvisory",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedAdvisory",
      displayName: "governedAdvisory",
      pluralDisplayName: "governedAdvisory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForDecision = defineLink({
  apiName: "auditEntryForDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedDecision",
      displayName: "auditedDecision",
      pluralDisplayName: "auditedDecision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeIncidentTicket = defineCreateObjectAction({
  objectType: objIncidentTicket,
  apiName: "intake-incident-ticket",
  displayName: "Intake Incident Ticket",
  description: "Create a new incident ticket from an incoming ICT operations report, validating severity and SLA ceiling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ticketCode: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignTechnicianToIncident = defineCreateObjectAction({
  objectType: objIncidentTicket,
  apiName: "assign-technician-to-incident",
  displayName: "Assign Technician to Incident",
  description: "Assign a certified technician to an open incident, enforcing certification superset coverage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ticketCode: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisoryRecord = defineCreateObjectAction({
  objectType: objAdvisoryRecord,
  apiName: "generate-advisory-record",
  displayName: "Generate Advisory Record",
  description: "Produce an advisory from the langgraph advise node, computing proposed response time and technician recommendation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedResponseMinutes: reqInt(),
    recommendedTechnicianId: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernAdvisoryDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-advisory-decision",
  displayName: "Govern Advisory Decision",
  description: "Execute the governor node to produce a commit or hold decision, with optional human-approval interrupt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Compute checksum and mark an audit ledger entry as immutable for compliance traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionRef: reqStr(),
    actorIdentityHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
