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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8521 under ADR-2608130100 and ADR-0093.",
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

export const objStudentRecord = defineObject({
  apiName: "StudentRecord",
  displayName: "Student Record",
  pluralDisplayName: "Student Records",
  description: "A learner enrolled in a general secondary education program, tracked from intake through graduation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    enrollmentDate: ts(),
    expectedGraduationYear: int(),
    isEnrolled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An evaluation of a student's eligibility under a specific jurisdiction's secondary education requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    isEligible: bool(),
    residencyMonths: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcademicIntegrityScreening = defineObject({
  apiName: "AcademicIntegrityScreening",
  displayName: "Academic Integrity Screening",
  pluralDisplayName: "Academic Integrity Screenings",
  description: "A screening process to detect academic integrity concerns before grading finalization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    integrityScore: dbl(),
    isFlagged: bool(),
    reviewNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGradeRecord = defineObject({
  apiName: "GradeRecord",
  displayName: "Grade Record",
  pluralDisplayName: "Grade Records",
  description: "A finalized grade entry for a student in a specific course or term.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courseCode: str(),
    termLabel: str(),
    finalScore: dbl(),
    isFinalized: bool(),
    finalizationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraduationEvent = defineObject({
  apiName: "GraduationEvent",
  displayName: "Graduation Event",
  pluralDisplayName: "Graduation Events",
  description: "A graduation finalization event confirming a student has completed secondary education requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graduationDate: ts(),
    diplomaNumber: str(),
    cumulativeGpa: dbl(),
    isConferralApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCurriculumPhase = defineObject({
  apiName: "CurriculumPhase",
  displayName: "Curriculum Phase",
  pluralDisplayName: "Curriculum Phases",
  description: "A defined phase within the secondary education curriculum progression model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseLabel: str(),
    phaseOrder: int(),
    isMandatory: bool(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudentHasJurisdictionAssessment = defineLink({
  apiName: "studentHasJurisdictionAssessment",
  one: {
    object: objStudentRecord,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "studentRecord",
      displayName: "studentRecord",
      pluralDisplayName: "studentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudentHasIntegrityScreening = defineLink({
  apiName: "studentHasIntegrityScreening",
  one: {
    object: objStudentRecord,
    metadata: {
      apiName: "integrityScreenings",
      displayName: "integrityScreenings",
      pluralDisplayName: "integrityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicIntegrityScreening,
    metadata: {
      apiName: "studentRecord",
      displayName: "studentRecord",
      pluralDisplayName: "studentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudentHasGradeRecords = defineLink({
  apiName: "studentHasGradeRecords",
  one: {
    object: objStudentRecord,
    metadata: {
      apiName: "gradeRecords",
      displayName: "gradeRecords",
      pluralDisplayName: "gradeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradeRecord,
    metadata: {
      apiName: "studentRecord",
      displayName: "studentRecord",
      pluralDisplayName: "studentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudentHasGraduationEvent = defineLink({
  apiName: "studentHasGraduationEvent",
  one: {
    object: objStudentRecord,
    metadata: {
      apiName: "graduationEvents",
      displayName: "graduationEvents",
      pluralDisplayName: "graduationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraduationEvent,
    metadata: {
      apiName: "studentRecord",
      displayName: "studentRecord",
      pluralDisplayName: "studentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCurriculumPhaseContainsGradeRecords = defineLink({
  apiName: "curriculumPhaseContainsGradeRecords",
  one: {
    object: objCurriculumPhase,
    metadata: {
      apiName: "gradeRecords",
      displayName: "gradeRecords",
      pluralDisplayName: "gradeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradeRecord,
    metadata: {
      apiName: "curriculumPhase",
      displayName: "curriculumPhase",
      pluralDisplayName: "curriculumPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStudentIntake = defineCreateObjectAction({
  objectType: objStudentRecord,
  apiName: "register-student-intake",
  displayName: "Register Student Intake",
  description: "Creates a new student record and initiates the intake workflow for a prospective secondary education student.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    enrollmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformJurisdictionEligibilityCheck = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "perform-jurisdiction-eligibility-check",
  displayName: "Perform Jurisdiction Eligibility Check",
  description: "Evaluates a student's eligibility under a specific jurisdiction's secondary education requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    isEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductAcademicIntegrityScreening = defineCreateObjectAction({
  objectType: objAcademicIntegrityScreening,
  apiName: "conduct-academic-integrity-screening",
  displayName: "Conduct Academic Integrity Screening",
  description: "Runs an academic integrity screening on a student prior to grade finalization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    integrityScore: reqDbl(),
    isFlagged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeGradeEntry = defineCreateObjectAction({
  objectType: objGradeRecord,
  apiName: "finalize-grade-entry",
  displayName: "Finalize Grade Entry",
  description: "Marks a grade record as finalized, locking the score and recording the finalization timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courseCode: reqStr(),
    termLabel: reqStr(),
    finalScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGraduationConferral = defineCreateObjectAction({
  objectType: objGraduationEvent,
  apiName: "approve-graduation-conferral",
  displayName: "Approve Graduation Conferral",
  description: "Approves a graduation event, issuing a diploma and confirming completion of secondary education requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graduationDate: reqTs(),
    diplomaNumber: reqStr(),
    cumulativeGpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
