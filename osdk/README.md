<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-crew — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-crew-v1`
- **Display Name**: Air Crew Management Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airCrewManagementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airCrewManagementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CrewMember` (PK: `entityId`) — An individual aircrew member registered in the scheduling system, carrying qualifications, seniority, and duty eligibility.
- `FlightDuty` (PK: `entityId`) — A scheduled flight duty assignment linking a crew member to a specific flight or operational task.
- `DutyTimeLog` (PK: `entityId`) — A record of actual duty hours flown or worked by a crew member, used for fatigue and regulatory compliance.
- `QualificationRecord` (PK: `entityId`) — A certification or rating held by a crew member, with expiry tracking and renewal status.
- `CrewPairing` (PK: `entityId`) — A constructed pairing of consecutive flight duties assigned to a single crew member within regulatory limits.
- `RosterPublication` (PK: `entityId`) — A published crew roster snapshot for a given operational period, binding crew assignments to flight duties.
