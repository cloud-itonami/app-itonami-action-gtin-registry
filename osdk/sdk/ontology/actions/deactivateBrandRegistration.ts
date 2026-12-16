import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateBrandRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandName: {
      displayName: 'BrandName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    brandOwnerCode: {
      displayName: 'BrandOwnerCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    deactivationReason: {
      displayName: 'DeactivationReason';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Deactivates an active brand registry entry with a recorded reason.
   */
  export interface Params {
    readonly brandName: ActionParam.PrimitiveType<'string'>;

    readonly brandOwnerCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deactivationReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an active brand registry entry with a recorded reason.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateBrandRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateBrandRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates an active brand registry entry with a recorded reason.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandName
 * @param {ActionParam.PrimitiveType<"string">} brandOwnerCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deactivationReason]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateBrandRegistration extends ActionDefinition<deactivateBrandRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateBrandRegistration';
    description: 'Deactivates an active brand registry entry with a recorded reason.';
    displayName: 'Deactivate Brand Registration';
    modifiedEntities: {
      BrandRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateBrandRegistration.ParamsDefinition;
    rid: 'ri.action.deactivate-brand-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-brand-registration';

    signatures: deactivateBrandRegistration.Signatures;
  };
  apiName: 'deactivateBrandRegistration';
  type: 'action';
  unsanitizedApiName: 'deactivate-brand-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateBrandRegistration: deactivateBrandRegistration = {
  apiName: 'deactivateBrandRegistration',
  type: 'action',
  unsanitizedApiName: 'deactivate-brand-registration',
  osdkMetadata: $osdkMetadata,
};
