import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTradeItemIdentity {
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
    gtinCode: {
      displayName: 'GtinCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    identifierFormat: {
      displayName: 'IdentifierFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    normalizedChecksum: {
      displayName: 'NormalizedChecksum';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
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
   * Creates a new trade-item identity record in draft status, validates the GTIN checksum, and associates it with a brand registry entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtinCode: ActionParam.PrimitiveType<'string'>;

    readonly identifierFormat: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly normalizedChecksum?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new trade-item identity record in draft status, validates the GTIN checksum, and associates it with a brand registry entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTradeItemIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTradeItemIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new trade-item identity record in draft status, validates the GTIN checksum, and associates it with a brand registry entry.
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
 * @param {ActionParam.PrimitiveType<"string">} gtinCode
 * @param {ActionParam.PrimitiveType<"string">} identifierFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [normalizedChecksum]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTradeItemIdentity extends ActionDefinition<registerTradeItemIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTradeItemIdentity';
    description: 'Creates a new trade-item identity record in draft status, validates the GTIN checksum, and associates it with a brand registry entry.';
    displayName: 'Register Trade Item Identity';
    modifiedEntities: {
      TradeItemIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTradeItemIdentity.ParamsDefinition;
    rid: 'ri.action.register-trade-item-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-trade-item-identity';

    signatures: registerTradeItemIdentity.Signatures;
  };
  apiName: 'registerTradeItemIdentity';
  type: 'action';
  unsanitizedApiName: 'register-trade-item-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTradeItemIdentity: registerTradeItemIdentity = {
  apiName: 'registerTradeItemIdentity',
  type: 'action',
  unsanitizedApiName: 'register-trade-item-identity',
  osdkMetadata: $osdkMetadata,
};
