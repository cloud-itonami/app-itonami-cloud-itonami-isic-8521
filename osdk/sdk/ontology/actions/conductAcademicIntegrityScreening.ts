import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductAcademicIntegrityScreening {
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
    integrityScore: {
      displayName: 'IntegrityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewNotes: {
      displayName: 'ReviewNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Runs an academic integrity screening on a student prior to grade finalization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityScore: ActionParam.PrimitiveType<'double'>;

    readonly isFlagged: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs an academic integrity screening on a student prior to grade finalization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductAcademicIntegrityScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductAcademicIntegrityScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs an academic integrity screening on a student prior to grade finalization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} integrityScore
 * @param {ActionParam.PrimitiveType<"boolean">} isFlagged
 * @param {ActionParam.PrimitiveType<"string">} [reviewNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductAcademicIntegrityScreening extends ActionDefinition<conductAcademicIntegrityScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductAcademicIntegrityScreening';
    description: 'Runs an academic integrity screening on a student prior to grade finalization.';
    displayName: 'Conduct Academic Integrity Screening';
    modifiedEntities: {
      AcademicIntegrityScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductAcademicIntegrityScreening.ParamsDefinition;
    rid: 'ri.action.conduct-academic-integrity-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-academic-integrity-screening';

    signatures: conductAcademicIntegrityScreening.Signatures;
  };
  apiName: 'conductAcademicIntegrityScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-academic-integrity-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductAcademicIntegrityScreening: conductAcademicIntegrityScreening = {
  apiName: 'conductAcademicIntegrityScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-academic-integrity-screening',
  osdkMetadata: $osdkMetadata,
};
