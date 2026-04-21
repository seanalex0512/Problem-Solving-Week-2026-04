// ============================================
// Question 4: RBACPermissionManager Implementation
// ============================================
// Implement the RBACPermissionManager class.
// It should use the PERMISSION_MATRIX from Q2 to check permissions.

import { Role, Resource, Action, PermissionManager } from './q1-type-definitions.ts';
import { PERMISSION_MATRIX } from './q2-permission-matrix.ts';

class RBACPermissionManager implements PermissionManager {
  private _role: Role;

  constructor(initialRole: Role = 'guest') {
    this._role = initialRole;
  }

  // TODO: Implement the role getter (readonly access to current role)
  get role(): Role {
    return this._role;
  }

  // TODO: Implement canPerform
  // 1. Look up the current role's permissions in PERMISSION_MATRIX
  // 2. Find the Permission entry matching the given resource
  // 3. Check if the given action is in that Permission's actions array
  // 4. Return whether the action is allowed
  canPerform(_resource: Resource, _action: Action): boolean {
    // Your code here
    return false;
  }

  // TODO: Implement getPermissions
  // Return the list of allowed actions for the given resource under the current role.
  // If the role has no access to the resource, return an empty array.
  // Return a copy to prevent external mutation.
  getPermissions(_resource: Resource): readonly Action[] {
    // Your code here
    return [];
  }

  // TODO: Implement setRole
  // Change the current role to the given role.
  setRole(_role: Role): void {
    // Your code here
  }
}

export { RBACPermissionManager };
