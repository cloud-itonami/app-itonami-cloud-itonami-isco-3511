import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governAdvisoryDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerRef: {
      displayName: 'AuditLedgerRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute the governor node to produce a commit or hold decision, with optional human-approval interrupt.
   */
  export interface Params {
    readonly auditLedgerRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the governor node to produce a commit or hold decision, with optional human-approval interrupt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governAdvisoryDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governAdvisoryDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the governor node to produce a commit or hold decision, with optional human-approval interrupt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governAdvisoryDecision extends ActionDefinition<governAdvisoryDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governAdvisoryDecision';
    description: 'Execute the governor node to produce a commit or hold decision, with optional human-approval interrupt.';
    displayName: 'Govern Advisory Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: governAdvisoryDecision.ParamsDefinition;
    rid: 'ri.action.govern-advisory-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'govern-advisory-decision';

    signatures: governAdvisoryDecision.Signatures;
  };
  apiName: 'governAdvisoryDecision';
  type: 'action';
  unsanitizedApiName: 'govern-advisory-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const governAdvisoryDecision: governAdvisoryDecision = {
  apiName: 'governAdvisoryDecision',
  type: 'action',
  unsanitizedApiName: 'govern-advisory-decision',
  osdkMetadata: $osdkMetadata,
};
