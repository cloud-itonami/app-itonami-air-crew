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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isFatigueExceeded: {
      displayName: 'IsFatigueExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedHours: {
      displayName: 'LoggedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    logTimestamp: {
      displayName: 'LogTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    restPeriodHours: {
      displayName: 'RestPeriodHours';
      multiplicity: false;
      nullable: false;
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
   * Records actual duty hours for a flight duty, triggering fatigue-limit evaluation and cumulative tracking.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFatigueExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedHours: ActionParam.PrimitiveType<'double'>;

    readonly logTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly restPeriodHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records actual duty hours for a flight duty, triggering fatigue-limit evaluation and cumulative tracking.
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
 * Records actual duty hours for a flight duty, triggering fatigue-limit evaluation and cumulative tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFatigueExceeded]
 * @param {ActionParam.PrimitiveType<"double">} loggedHours
 * @param {ActionParam.PrimitiveType<"timestamp">} logTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} restPeriodHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logDutyTime extends ActionDefinition<logDutyTime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDutyTime';
    description: 'Records actual duty hours for a flight duty, triggering fatigue-limit evaluation and cumulative tracking.';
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
