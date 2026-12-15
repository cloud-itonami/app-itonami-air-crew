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
  description: "Common governed interface for cloud-itonami/app-itonami-air-crew under ADR-2608130100 and ADR-0093.",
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

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual aircrew member registered in the roster system with qualifications, certifications, and scheduling eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shimei: str(),
    shokugyoku: str(),
    kokuji: str(),
    rosterStatus: str(),
    qualificationExpiry: ts(),
    fatigueScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightDuty = defineObject({
  apiName: "FlightDuty",
  displayName: "Flight Duty",
  pluralDisplayName: "Flight Dutys",
  description: "A scheduled duty period assigned to one or more crew members, encompassing flight segments, ground time, and rest requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pairingCode: str(),
    dutyStart: ts(),
    dutyEnd: ts(),
    plannedFlightHours: dbl(),
    actualFlightHours: dbl(),
    restPeriodHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualificationRecord = defineObject({
  apiName: "QualificationRecord",
  displayName: "Qualification Record",
  pluralDisplayName: "Qualification Records",
  description: "A certification or rating held by a crew member, tracked for currency, renewal, and regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shikakuMeisho: str(),
    issuingAuthority: str(),
    issueDate: ts(),
    expiryDate: ts(),
    recurrenceIntervalDays: int(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewPairing = defineObject({
  apiName: "CrewPairing",
  displayName: "Crew Pairing",
  pluralDisplayName: "Crew Pairings",
  description: "A constructed pairing of consecutive flight duties assigned to a single crew member, validated against rest and duty-time regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pairingId: str(),
    totalDutyHours: dbl(),
    totalRestHours: dbl(),
    maxLegs: int(),
    isCompliant: bool(),
    constructionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDutyTimeLog = defineObject({
  apiName: "DutyTimeLog",
  displayName: "Duty Time Log",
  pluralDisplayName: "Duty Time Logs",
  description: "A record of actual duty time for a crew member, used for fatigue monitoring and regulatory reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logDate: ts(),
    flightHours: dbl(),
    groundTimeHours: dbl(),
    cumulativeMonthlyHours: dbl(),
    isFatigueExceeded: bool(),
    reportingStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRosterPublication = defineObject({
  apiName: "RosterPublication",
  displayName: "Roster Publication",
  pluralDisplayName: "Roster Publications",
  description: "A published crew roster snapshot containing all scheduled duties and assignments for a given period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    coverageStart: ts(),
    coverageEnd: ts(),
    totalCrewAssigned: int(),
    totalDutiesScheduled: int(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewMemberHasQualification = defineLink({
  apiName: "crewMemberHasQualification",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "qualificationRecords",
      displayName: "qualificationRecords",
      pluralDisplayName: "qualificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualificationRecord,
    metadata: {
      apiName: "holder",
      displayName: "holder",
      pluralDisplayName: "holder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberAssignedToDuty = defineLink({
  apiName: "crewMemberAssignedToDuty",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedDuties",
      displayName: "assignedDuties",
      pluralDisplayName: "assignedDuties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightDuty,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightDutyPartOfPairing = defineLink({
  apiName: "flightDutyPartOfPairing",
  one: {
    object: objFlightDuty,
    metadata: {
      apiName: "pairingDuties",
      displayName: "pairingDuties",
      pluralDisplayName: "pairingDuties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewPairing,
    metadata: {
      apiName: "parentPairing",
      displayName: "parentPairing",
      pluralDisplayName: "parentPairing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberLoggedDutyTime = defineLink({
  apiName: "crewMemberLoggedDutyTime",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "dutyTimeLogs",
      displayName: "dutyTimeLogs",
      pluralDisplayName: "dutyTimeLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDutyTimeLog,
    metadata: {
      apiName: "loggedBy",
      displayName: "loggedBy",
      pluralDisplayName: "loggedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRosterPublicationContainsDuty = defineLink({
  apiName: "rosterPublicationContainsDuty",
  one: {
    object: objRosterPublication,
    metadata: {
      apiName: "scheduledDuties",
      displayName: "scheduledDuties",
      pluralDisplayName: "scheduledDuties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightDuty,
    metadata: {
      apiName: "containingPublication",
      displayName: "containingPublication",
      pluralDisplayName: "containingPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishCrewRoster = defineCreateObjectAction({
  objectType: objRosterPublication,
  apiName: "publish-crew-roster",
  displayName: "Publish Crew Roster",
  description: "Marks a roster publication as final and distributes it to all assigned crew members.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    coverageStart: reqTs(),
    coverageEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuildCrewPairing = defineCreateObjectAction({
  objectType: objCrewPairing,
  apiName: "build-crew-pairing",
  displayName: "Build Crew Pairing",
  description: "Constructs a new pairing from consecutive flight duties and validates rest compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pairingId: reqStr(),
    totalDutyHours: reqDbl(),
    totalRestHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrackQualificationRenewal = defineCreateObjectAction({
  objectType: objQualificationRecord,
  apiName: "track-qualification-renewal",
  displayName: "Track Qualification Renewal",
  description: "Updates the renewal status and schedules a reminder before qualification expiry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shikakuMeisho: reqStr(),
    issuingAuthority: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDutyTime = defineCreateObjectAction({
  objectType: objDutyTimeLog,
  apiName: "log-duty-time",
  displayName: "Log Duty Time",
  description: "Records actual flight and ground hours for a completed duty period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logDate: reqTs(),
    flightHours: reqDbl(),
    groundTimeHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToDuty = defineCreateObjectAction({
  objectType: objFlightDuty,
  apiName: "assign-crew-to-duty",
  displayName: "Assign Crew to Duty",
  description: "Assigns a qualified crew member to a flight duty, checking eligibility and fatigue limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pairingCode: reqStr(),
    dutyStart: reqTs(),
    dutyEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
