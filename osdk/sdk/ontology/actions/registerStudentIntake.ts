import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStudentIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    expectedGraduationYear: {
      displayName: 'ExpectedGraduationYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    familyName: {
      displayName: 'FamilyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    givenName: {
      displayName: 'GivenName';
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
    isEnrolled: {
      displayName: 'IsEnrolled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates a new student record and initiates the intake workflow for a prospective secondary education student.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedGraduationYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly familyName: ActionParam.PrimitiveType<'string'>;

    readonly givenName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnrolled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new student record and initiates the intake workflow for a prospective secondary education student.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStudentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStudentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new student record and initiates the intake workflow for a prospective secondary education student.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [expectedGraduationYear]
 * @param {ActionParam.PrimitiveType<"string">} familyName
 * @param {ActionParam.PrimitiveType<"string">} givenName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnrolled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStudentIntake extends ActionDefinition<registerStudentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStudentIntake';
    description: 'Creates a new student record and initiates the intake workflow for a prospective secondary education student.';
    displayName: 'Register Student Intake';
    modifiedEntities: {
      StudentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStudentIntake.ParamsDefinition;
    rid: 'ri.action.register-student-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-student-intake';

    signatures: registerStudentIntake.Signatures;
  };
  apiName: 'registerStudentIntake';
  type: 'action';
  unsanitizedApiName: 'register-student-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStudentIntake: registerStudentIntake = {
  apiName: 'registerStudentIntake',
  type: 'action',
  unsanitizedApiName: 'register-student-intake',
  osdkMetadata: $osdkMetadata,
};
