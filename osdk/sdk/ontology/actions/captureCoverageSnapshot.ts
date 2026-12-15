import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureCoverageSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeBrandCount: {
      displayName: 'ActiveBrandCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    coverageByCategory: {
      displayName: 'CoverageByCategory';
      multiplicity: false;
      nullable: true;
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
    publishedRatio: {
      displayName: 'PublishedRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalIdentifiers: {
      displayName: 'TotalIdentifiers';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generates an immutable point-in-time snapshot of registry coverage metrics across all active brands and identifiers.
   */
  export interface Params {
    readonly activeBrandCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly coverageByCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishedRatio: ActionParam.PrimitiveType<'double'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalIdentifiers: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates an immutable point-in-time snapshot of registry coverage metrics across all active brands and identifiers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureCoverageSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureCoverageSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates an immutable point-in-time snapshot of registry coverage metrics across all active brands and identifiers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeBrandCount]
 * @param {ActionParam.PrimitiveType<"string">} [coverageByCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} publishedRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalIdentifiers
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureCoverageSnapshot extends ActionDefinition<captureCoverageSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureCoverageSnapshot';
    description: 'Generates an immutable point-in-time snapshot of registry coverage metrics across all active brands and identifiers.';
    displayName: 'Capture Coverage Snapshot';
    modifiedEntities: {
      CoverageSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureCoverageSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-coverage-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-coverage-snapshot';

    signatures: captureCoverageSnapshot.Signatures;
  };
  apiName: 'captureCoverageSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-coverage-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureCoverageSnapshot: captureCoverageSnapshot = {
  apiName: 'captureCoverageSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-coverage-snapshot',
  osdkMetadata: $osdkMetadata,
};
