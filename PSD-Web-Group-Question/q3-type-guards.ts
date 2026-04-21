// ============================================
// Question 3: Type Guards
// ============================================
// Implement type guard functions for the RBAC system.
// Type guards use the `value is Type` return type syntax.

import { Role, Action } from './q1-type-definitions.ts';

// TODO: Implement isAdmin
// Returns true if the given role is 'admin'
// Use the type predicate: role is 'admin'
function isAdmin(role: Role): role is 'admin' {
  // Your code here
  return false;
}

// TODO: Implement hasElevatedRole
// Returns true if the role is 'admin' or 'editor'
// Use the type predicate: role is 'admin' | 'editor'
function hasElevatedRole(role: Role): role is 'admin' | 'editor' {
  // Your code here
  return false;
}

// TODO: Implement isValidRole
// Returns true if the given string is one of the valid Role values
// Valid roles: 'admin', 'editor', 'viewer', 'guest'
function isValidRole(value: string): value is Role {
  // Your code here
  return false;
}

// TODO: Implement isWriteAction
// Returns true if the action modifies data (create, update, or delete)
// Returns false for read-only actions
// Use the type predicate: action is 'create' | 'update' | 'delete'
function isWriteAction(action: Action): action is 'create' | 'update' | 'delete' {
  // Your code here
  return false;
}

export { isAdmin, hasElevatedRole, isValidRole, isWriteAction };
