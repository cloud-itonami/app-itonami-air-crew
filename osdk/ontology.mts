import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual aircrew member registered in the scheduling system, carrying qualifications, seniority, and duty eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    seniorityRank: str(),
    baseAirportCode: str(),
    isEligibleForDuty: bool(),
    lastQualificationCheck: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightDuty = defineObject({
  apiName: "FlightDuty",
  displayName: "Flight Duty",
  pluralDisplayName: "Flight Dutys",
  description: "A scheduled flight duty assignment linking a crew member to a specific flight or operational task.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureAirport: str(),
    arrivalAirport: str(),
    scheduledDeparture: ts(),
    scheduledArrival: ts(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDutyTimeLog = defineObject({
  apiName: "DutyTimeLog",
  displayName: "Duty Time Log",
  pluralDisplayName: "Duty Time Logs",
  description: "A record of actual duty hours flown or worked by a crew member, used for fatigue and regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loggedHours: dbl(),
    restPeriodHours: dbl(),
    logTimestamp: ts(),
    isFatigueExceeded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualificationRecord = defineObject({
  apiName: "QualificationRecord",
  displayName: "Qualification Record",
  pluralDisplayName: "Qualification Records",
  description: "A certification or rating held by a crew member, with expiry tracking and renewal status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qualificationType: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    isRenewalPending: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewPairing = defineObject({
  apiName: "CrewPairing",
  displayName: "Crew Pairing",
  pluralDisplayName: "Crew Pairings",
  description: "A constructed pairing of consecutive flight duties assigned to a single crew member within regulatory limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pairingCode: str(),
    totalDutyHours: dbl(),
    isCompliant: bool(),
    constructedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRosterPublication = defineObject({
  apiName: "RosterPublication",
  displayName: "Roster Publication",
  pluralDisplayName: "Roster Publications",
  description: "A published crew roster snapshot for a given operational period, binding crew assignments to flight duties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    effectivePeriodStart: ts(),
    effectivePeriodEnd: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDutyTimeLoggedForDuty = defineLink({
  apiName: "dutyTimeLoggedForDuty",
  one: {
    object: objDutyTimeLog,
    metadata: {
      apiName: "loggedDuty",
      displayName: "loggedDuty",
      pluralDisplayName: "loggedDuty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightDuty,
    metadata: {
      apiName: "dutyTimeLogs",
      displayName: "dutyTimeLogs",
      pluralDisplayName: "dutyTimeLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualificationHeldByCrewMember = defineLink({
  apiName: "qualificationHeldByCrewMember",
  one: {
    object: objQualificationRecord,
    metadata: {
      apiName: "heldByCrewMember",
      displayName: "heldByCrewMember",
      pluralDisplayName: "heldByCrewMember",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "qualificationRecords",
      displayName: "qualificationRecords",
      pluralDisplayName: "qualificationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPairingContainsDuties = defineLink({
  apiName: "pairingContainsDuties",
  one: {
    object: objCrewPairing,
    metadata: {
      apiName: "pairingDuties",
      displayName: "pairingDuties",
      pluralDisplayName: "pairingDuties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightDuty,
    metadata: {
      apiName: "containingPairings",
      displayName: "containingPairings",
      pluralDisplayName: "containingPairings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRosterPublicationCoversPairings = defineLink({
  apiName: "rosterPublicationCoversPairings",
  one: {
    object: objRosterPublication,
    metadata: {
      apiName: "coveredPairings",
      displayName: "coveredPairings",
      pluralDisplayName: "coveredPairings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewPairing,
    metadata: {
      apiName: "coveringPublication",
      displayName: "coveringPublication",
      pluralDisplayName: "coveringPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airCrewManagementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airCrewManagementGovernedRecords",
      displayName: "airCrewManagementGovernedRecords",
      pluralDisplayName: "airCrewManagementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airCrewManagementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airCrewManagementDomainItems",
      displayName: "airCrewManagementDomainItems",
      pluralDisplayName: "airCrewManagementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAssignCrewToDuty = defineCreateObjectAction({
  objectType: objFlightDuty,
  apiName: "assign-crew-to-duty",
  displayName: "Assign Crew to Duty",
  description: "Assigns a qualified crew member to a specific flight duty, validating qualification currency and duty eligibility before assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureAirport: reqStr(),
    arrivalAirport: reqStr(),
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
  description: "Constructs a new crew pairing from consecutive flight duties, enforcing regulatory duty-hour and rest-period constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pairingCode: reqStr(),
    totalDutyHours: reqDbl(),
    isCompliant: reqBool(),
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
  description: "Records actual duty hours for a flight duty, triggering fatigue-limit evaluation and cumulative tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loggedHours: reqDbl(),
    restPeriodHours: reqDbl(),
    logTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCrewRoster = defineCreateObjectAction({
  objectType: objRosterPublication,
  apiName: "publish-crew-roster",
  displayName: "Publish Crew Roster",
  description: "Finalizes and publishes a crew roster for an operational period, computing the validation digest and locking assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    effectivePeriodStart: reqTs(),
    effectivePeriodEnd: reqTs(),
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
  description: "Initiates or updates the renewal workflow for an expiring qualification, tracking status through to completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qualificationType: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
