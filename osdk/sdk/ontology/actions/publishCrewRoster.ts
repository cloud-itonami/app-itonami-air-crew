import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCrewRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageEnd: {
      displayName: 'CoverageEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    coverageStart: {
      displayName: 'CoverageStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCrewAssigned: {
      displayName: 'TotalCrewAssigned';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalDutiesScheduled: {
      displayName: 'TotalDutiesScheduled';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks a roster publication as final and distributes it to all assigned crew members.
   */
  export interface Params {
    readonly coverageEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly coverageStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCrewAssigned?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalDutiesScheduled?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a roster publication as final and distributes it to all assigned crew members.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCrewRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCrewRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a roster publication as final and distributes it to all assigned crew members.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} coverageEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} coverageStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"integer">} [totalCrewAssigned]
 * @param {ActionParam.PrimitiveType<"integer">} [totalDutiesScheduled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCrewRoster extends ActionDefinition<publishCrewRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCrewRoster';
    description: 'Marks a roster publication as final and distributes it to all assigned crew members.';
    displayName: 'Publish Crew Roster';
    modifiedEntities: {
      RosterPublication: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCrewRoster.ParamsDefinition;
    rid: 'ri.action.publish-crew-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-crew-roster';

    signatures: publishCrewRoster.Signatures;
  };
  apiName: 'publishCrewRoster';
  type: 'action';
  unsanitizedApiName: 'publish-crew-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCrewRoster: publishCrewRoster = {
  apiName: 'publishCrewRoster',
  type: 'action',
  unsanitizedApiName: 'publish-crew-roster',
  osdkMetadata: $osdkMetadata,
};
