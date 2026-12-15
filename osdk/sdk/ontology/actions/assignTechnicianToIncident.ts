import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignTechnicianToIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOpen: {
      displayName: 'IsOpen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    slaCeilingMinutes: {
      displayName: 'SlaCeilingMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ticketCode: {
      displayName: 'TicketCode';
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
   * Assign a certified technician to an open incident, enforcing certification superset coverage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOpen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly slaCeilingMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ticketCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a certified technician to an open incident, enforcing certification superset coverage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignTechnicianToIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignTechnicianToIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a certified technician to an open incident, enforcing certification superset coverage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOpen]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportedAt
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"integer">} [slaCeilingMinutes]
 * @param {ActionParam.PrimitiveType<"string">} ticketCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignTechnicianToIncident extends ActionDefinition<assignTechnicianToIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignTechnicianToIncident';
    description: 'Assign a certified technician to an open incident, enforcing certification superset coverage.';
    displayName: 'Assign Technician to Incident';
    modifiedEntities: {
      IncidentTicket: {
        created: true;
        modified: false;
      };
    };
    parameters: assignTechnicianToIncident.ParamsDefinition;
    rid: 'ri.action.assign-technician-to-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-technician-to-incident';

    signatures: assignTechnicianToIncident.Signatures;
  };
  apiName: 'assignTechnicianToIncident';
  type: 'action';
  unsanitizedApiName: 'assign-technician-to-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignTechnicianToIncident: assignTechnicianToIncident = {
  apiName: 'assignTechnicianToIncident',
  type: 'action',
  unsanitizedApiName: 'assign-technician-to-incident',
  osdkMetadata: $osdkMetadata,
};
