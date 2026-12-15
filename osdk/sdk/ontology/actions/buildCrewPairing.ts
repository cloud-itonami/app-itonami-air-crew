import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buildCrewPairing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constructionTimestamp: {
      displayName: 'ConstructionTimestamp';
      multiplicity: false;
      nullable: true;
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxLegs: {
      displayName: 'MaxLegs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pairingId: {
      displayName: 'PairingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDutyHours: {
      displayName: 'TotalDutyHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalRestHours: {
      displayName: 'TotalRestHours';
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
   * Constructs a new pairing from consecutive flight duties and validates rest compliance.
   */
  export interface Params {
    readonly constructionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxLegs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pairingId: ActionParam.PrimitiveType<'string'>;

    readonly totalDutyHours: ActionParam.PrimitiveType<'double'>;

    readonly totalRestHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Constructs a new pairing from consecutive flight duties and validates rest compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buildCrewPairing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buildCrewPairing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Constructs a new pairing from consecutive flight duties and validates rest compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [constructionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"integer">} [maxLegs]
 * @param {ActionParam.PrimitiveType<"string">} pairingId
 * @param {ActionParam.PrimitiveType<"double">} totalDutyHours
 * @param {ActionParam.PrimitiveType<"double">} totalRestHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildCrewPairing extends ActionDefinition<buildCrewPairing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildCrewPairing';
    description: 'Constructs a new pairing from consecutive flight duties and validates rest compliance.';
    displayName: 'Build Crew Pairing';
    modifiedEntities: {
      CrewPairing: {
        created: true;
        modified: false;
      };
    };
    parameters: buildCrewPairing.ParamsDefinition;
    rid: 'ri.action.build-crew-pairing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'build-crew-pairing';

    signatures: buildCrewPairing.Signatures;
  };
  apiName: 'buildCrewPairing';
  type: 'action';
  unsanitizedApiName: 'build-crew-pairing';
  osdkMetadata: typeof $osdkMetadata;
}

export const buildCrewPairing: buildCrewPairing = {
  apiName: 'buildCrewPairing',
  type: 'action',
  unsanitizedApiName: 'build-crew-pairing',
  osdkMetadata: $osdkMetadata,
};
