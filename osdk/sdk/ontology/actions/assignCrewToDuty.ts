import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToDuty {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualFlightHours: {
      displayName: 'ActualFlightHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dutyEnd: {
      displayName: 'DutyEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dutyStart: {
      displayName: 'DutyStart';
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
    pairingCode: {
      displayName: 'PairingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedFlightHours: {
      displayName: 'PlannedFlightHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    restPeriodHours: {
      displayName: 'RestPeriodHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Assigns a qualified crew member to a flight duty, checking eligibility and fatigue limits.
   */
  export interface Params {
    readonly actualFlightHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dutyEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly dutyStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pairingCode: ActionParam.PrimitiveType<'string'>;

    readonly plannedFlightHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly restPeriodHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a qualified crew member to a flight duty, checking eligibility and fatigue limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToDuty.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToDuty.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a qualified crew member to a flight duty, checking eligibility and fatigue limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualFlightHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dutyEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} dutyStart
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} pairingCode
 * @param {ActionParam.PrimitiveType<"double">} [plannedFlightHours]
 * @param {ActionParam.PrimitiveType<"double">} [restPeriodHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToDuty extends ActionDefinition<assignCrewToDuty.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToDuty';
    description: 'Assigns a qualified crew member to a flight duty, checking eligibility and fatigue limits.';
    displayName: 'Assign Crew to Duty';
    modifiedEntities: {
      FlightDuty: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToDuty.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-duty';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-duty';

    signatures: assignCrewToDuty.Signatures;
  };
  apiName: 'assignCrewToDuty';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-duty';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToDuty: assignCrewToDuty = {
  apiName: 'assignCrewToDuty',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-duty',
  osdkMetadata: $osdkMetadata,
};
