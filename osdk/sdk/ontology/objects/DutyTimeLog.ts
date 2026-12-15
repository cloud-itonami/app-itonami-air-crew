import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewMember } from './CrewMember.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DutyTimeLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'cumulativeMonthlyHours'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flightHours'
    | 'governanceStatus'
    | 'groundTimeHours'
    | 'isFatigueExceeded'
    | 'logDate'
    | 'reportingStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly loggedBy: $SingleLinkAccessor<CrewMember>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CumulativeMonthlyHours'
     */
    readonly cumulativeMonthlyHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlightHours'
     */
    readonly flightHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GroundTimeHours'
     */
    readonly groundTimeHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFatigueExceeded'
     */
    readonly isFatigueExceeded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogDate'
     */
    readonly logDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportingStatus'
     */
    readonly reportingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DutyTimeLog, DutyTimeLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DutyTimeLog.Props = keyof DutyTimeLog.Props,
  > = $Osdk.Instance<DutyTimeLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DutyTimeLog.Props = keyof DutyTimeLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DutyTimeLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DutyTimeLog';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DutyTimeLog.ObjectSet;
    props: DutyTimeLog.Props;
    linksType: DutyTimeLog.Links;
    strictProps: DutyTimeLog.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DutyTimeLog';
    description: 'A record of actual duty time for a crew member, used for fatigue monitoring and regulatory reporting.';
    displayName: 'Duty Time Log';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      loggedBy: $ObjectMetadata.Link<CrewMember, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CumulativeMonthlyHours'
       */
      cumulativeMonthlyHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlightHours'
       */
      flightHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GroundTimeHours'
       */
      groundTimeHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFatigueExceeded'
       */
      isFatigueExceeded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogDate'
       */
      logDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportingStatus'
       */
      reportingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DutyTimeLog';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DutyTimeLog = {
  type: 'object',
  apiName: 'DutyTimeLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DutyTimeLog',
  },
} satisfies DutyTimeLog & { internalDoNotUseMetadata: { rid: string } } as DutyTimeLog;
