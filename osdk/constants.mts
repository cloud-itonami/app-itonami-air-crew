export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-crew" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-crew-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aircrewmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirCrew" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Crew Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline crew scheduling, qualification tracking, fatigue assessment, and duty-time recording within the itonami air-crew appview." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-crew-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "FlightDuty": "entityId",
  "QualificationRecord": "entityId",
  "CrewPairing": "entityId",
  "DutyTimeLog": "entityId",
  "RosterPublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-crew-roster": {
    "objectType": "RosterPublication",
    "primaryKey": "entityId"
  },
  "build-crew-pairing": {
    "objectType": "CrewPairing",
    "primaryKey": "entityId"
  },
  "track-qualification-renewal": {
    "objectType": "QualificationRecord",
    "primaryKey": "entityId"
  },
  "log-duty-time": {
    "objectType": "DutyTimeLog",
    "primaryKey": "entityId"
  },
  "assign-crew-to-duty": {
    "objectType": "FlightDuty",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
