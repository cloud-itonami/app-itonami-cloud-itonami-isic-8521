import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGraduationConferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeGpa: {
      displayName: 'CumulativeGpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    diplomaNumber: {
      displayName: 'DiplomaNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    graduationDate: {
      displayName: 'GraduationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isConferralApproved: {
      displayName: 'IsConferralApproved';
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
   * Approves a graduation event, issuing a diploma and confirming completion of secondary education requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeGpa: ActionParam.PrimitiveType<'double'>;

    readonly diplomaNumber: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graduationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isConferralApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a graduation event, issuing a diploma and confirming completion of secondary education requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGraduationConferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGraduationConferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a graduation event, issuing a diploma and confirming completion of secondary education requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cumulativeGpa
 * @param {ActionParam.PrimitiveType<"string">} diplomaNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} graduationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isConferralApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGraduationConferral extends ActionDefinition<approveGraduationConferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGraduationConferral';
    description: 'Approves a graduation event, issuing a diploma and confirming completion of secondary education requirements.';
    displayName: 'Approve Graduation Conferral';
    modifiedEntities: {
      GraduationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGraduationConferral.ParamsDefinition;
    rid: 'ri.action.approve-graduation-conferral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-graduation-conferral';

    signatures: approveGraduationConferral.Signatures;
  };
  apiName: 'approveGraduationConferral';
  type: 'action';
  unsanitizedApiName: 'approve-graduation-conferral';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGraduationConferral: approveGraduationConferral = {
  apiName: 'approveGraduationConferral',
  type: 'action',
  unsanitizedApiName: 'approve-graduation-conferral',
  osdkMetadata: $osdkMetadata,
};
