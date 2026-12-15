import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePriorityScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetKind: {
      displayName: 'AssetKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetName: {
      displayName: 'AssetName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCollectedAt: {
      displayName: 'LastCollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    priorityScore: {
      displayName: 'PriorityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Recompute the priority score for an asset using active priority rules.
   */
  export interface Params {
    readonly assetKind: ActionParam.PrimitiveType<'string'>;

    readonly assetName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCollectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly priorityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the priority score for an asset using active priority rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePriorityScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePriorityScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the priority score for an asset using active priority rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetKind
 * @param {ActionParam.PrimitiveType<"string">} assetName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCollectedAt]
 * @param {ActionParam.PrimitiveType<"double">} priorityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePriorityScore extends ActionDefinition<computePriorityScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePriorityScore';
    description: 'Recompute the priority score for an asset using active priority rules.';
    displayName: 'Compute Priority Score';
    modifiedEntities: {
      AssetRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computePriorityScore.ParamsDefinition;
    rid: 'ri.action.compute-priority-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-priority-score';

    signatures: computePriorityScore.Signatures;
  };
  apiName: 'computePriorityScore';
  type: 'action';
  unsanitizedApiName: 'compute-priority-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePriorityScore: computePriorityScore = {
  apiName: 'computePriorityScore',
  type: 'action',
  unsanitizedApiName: 'compute-priority-score',
  osdkMetadata: $osdkMetadata,
};
