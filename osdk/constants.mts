export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8521" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-852-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.generalsecondaryeducation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8521" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8521 Secondary Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for general secondary education operations covering student intake, jurisdiction assessment, academic-integrity screening, grading finalization, and graduation finalization." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/general-secondary-education-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentRecord": "entityId",
  "JurisdictionAssessment": "entityId",
  "AcademicIntegrityScreening": "entityId",
  "GradeRecord": "entityId",
  "GraduationEvent": "entityId",
  "CurriculumPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-student-intake": {
    "objectType": "StudentRecord",
    "primaryKey": "entityId"
  },
  "perform-jurisdiction-eligibility-check": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "conduct-academic-integrity-screening": {
    "objectType": "AcademicIntegrityScreening",
    "primaryKey": "entityId"
  },
  "finalize-grade-entry": {
    "objectType": "GradeRecord",
    "primaryKey": "entityId"
  },
  "approve-graduation-conferral": {
    "objectType": "GraduationEvent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
