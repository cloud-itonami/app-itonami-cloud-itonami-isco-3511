import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisoryRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedResponseMinutes: {
      displayName: 'ProposedResponseMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    recommendedTechnicianId: {
      displayName: 'RecommendedTechnicianId';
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
   * Produce an advisory from the langgraph advise node, computing proposed response time and technician recommendation.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedResponseMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly recommendedTechnicianId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce an advisory from the langgraph advise node, computing proposed response time and technician recommendation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisoryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisoryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce an advisory from the langgraph advise node, computing proposed response time and technician recommendation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} proposedResponseMinutes
 * @param {ActionParam.PrimitiveType<"string">} recommendedTechnicianId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisoryRecord extends ActionDefinition<generateAdvisoryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisoryRecord';
    description: 'Produce an advisory from the langgraph advise node, computing proposed response time and technician recommendation.';
    displayName: 'Generate Advisory Record';
    modifiedEntities: {
      AdvisoryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisoryRecord.ParamsDefinition;
    rid: 'ri.action.generate-advisory-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisory-record';

    signatures: generateAdvisoryRecord.Signatures;
  };
  apiName: 'generateAdvisoryRecord';
  type: 'action';
  unsanitizedApiName: 'generate-advisory-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisoryRecord: generateAdvisoryRecord = {
  apiName: 'generateAdvisoryRecord',
  type: 'action',
  unsanitizedApiName: 'generate-advisory-record',
  osdkMetadata: $osdkMetadata,
};
