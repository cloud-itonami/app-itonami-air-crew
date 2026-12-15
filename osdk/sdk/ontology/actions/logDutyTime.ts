import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDutyTime {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeMonthlyHours: {
      displayName: 'CumulativeMonthlyHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    flightHours: {
      displayName: 'FlightHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    groundTimeHours: {
      displayName: 'GroundTimeHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isFatigueExceeded: {
      displayName: 'IsFatigueExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logDate: {
      displayName: 'LogDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportingStatus: {
      displayName: 'ReportingStatus';
      multiplicity: false;
      nullable: true;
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
   * Records actual flight and ground hours for a completed duty period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeMonthlyHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightHours: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groundTimeHours: ActionParam.PrimitiveType<'double'>;

    readonly isFatigueExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records actual flight and ground hours for a completed duty period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDutyTime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDutyTime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records actual flight and ground hours for a completed duty period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [cumulativeMonthlyHours]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flightHours
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} groundTimeHours
 * @param {ActionParam.PrimitiveType<"boolean">} [isFatigueExceeded]
 * @param {ActionParam.PrimitiveType<"timestamp">} logDate
 * @param {ActionParam.PrimitiveType<"string">} [reportingStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logDutyTime extends ActionDefinition<logDutyTime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDutyTime';
    description: 'Records actual flight and ground hours for a completed duty period.';
    displayName: 'Log Duty Time';
    modifiedEntities: {
      DutyTimeLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logDutyTime.ParamsDefinition;
    rid: 'ri.action.log-duty-time';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-duty-time';

    signatures: logDutyTime.Signatures;
  };
  apiName: 'logDutyTime';
  type: 'action';
  unsanitizedApiName: 'log-duty-time';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDutyTime: logDutyTime = {
  apiName: 'logDutyTime',
  type: 'action',
  unsanitizedApiName: 'log-duty-time',
  osdkMetadata: $osdkMetadata,
};
