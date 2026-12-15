import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runParityCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterResult: {
      displayName: 'AdapterResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    fixtureId: {
      displayName: 'FixtureId';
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
    guestResult: {
      displayName: 'GuestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassing: {
      displayName: 'IsPassing';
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
   * Execute a parity fixture row and record whether guest and adapter results match.
   */
  export interface Params {
    readonly adapterResult: ActionParam.PrimitiveType<'string'>;

    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fixtureId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestResult: ActionParam.PrimitiveType<'string'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a parity fixture row and record whether guest and adapter results match.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runParityCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runParityCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a parity fixture row and record whether guest and adapter results match.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fixtureId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestResult
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runParityCheck extends ActionDefinition<runParityCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runParityCheck';
    description: 'Execute a parity fixture row and record whether guest and adapter results match.';
    displayName: 'Run Parity Check';
    modifiedEntities: {
      ParityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runParityCheck.ParamsDefinition;
    rid: 'ri.action.run-parity-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-parity-check';

    signatures: runParityCheck.Signatures;
  };
  apiName: 'runParityCheck';
  type: 'action';
  unsanitizedApiName: 'run-parity-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runParityCheck: runParityCheck = {
  apiName: 'runParityCheck',
  type: 'action',
  unsanitizedApiName: 'run-parity-check',
  osdkMetadata: $osdkMetadata,
};
