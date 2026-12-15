import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeGradeEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    courseCode: {
      displayName: 'CourseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    finalizationDate: {
      displayName: 'FinalizationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    finalScore: {
      displayName: 'FinalScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    termLabel: {
      displayName: 'TermLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a grade record as finalized, locking the score and recording the finalization timestamp.
   */
  export interface Params {
    readonly courseCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly finalScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly termLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a grade record as finalized, locking the score and recording the finalization timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeGradeEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeGradeEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a grade record as finalized, locking the score and recording the finalization timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} courseCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [finalizationDate]
 * @param {ActionParam.PrimitiveType<"double">} finalScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} termLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeGradeEntry extends ActionDefinition<finalizeGradeEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeGradeEntry';
    description: 'Marks a grade record as finalized, locking the score and recording the finalization timestamp.';
    displayName: 'Finalize Grade Entry';
    modifiedEntities: {
      GradeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeGradeEntry.ParamsDefinition;
    rid: 'ri.action.finalize-grade-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-grade-entry';

    signatures: finalizeGradeEntry.Signatures;
  };
  apiName: 'finalizeGradeEntry';
  type: 'action';
  unsanitizedApiName: 'finalize-grade-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeGradeEntry: finalizeGradeEntry = {
  apiName: 'finalizeGradeEntry',
  type: 'action',
  unsanitizedApiName: 'finalize-grade-entry',
  osdkMetadata: $osdkMetadata,
};
