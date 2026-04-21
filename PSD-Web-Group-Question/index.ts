// ============================================
// RBAC Permission System — Compiled Index File
// ============================================

export { Role, Resource, Action, Permission, PermissionMatrix, PermissionManager } from './q1-type-definitions.ts';
export { PERMISSION_MATRIX } from './q2-permission-matrix.ts';
export { isAdmin, hasElevatedRole, isValidRole, isWriteAction } from './q3-type-guards.ts';
export { RBACPermissionManager } from './q4-implementation.ts';
