// ============================================
// Question 2: Permission Matrix
// ============================================
// Define the permission matrix that maps each role to its allowed actions per resource.
//
// Use the following table as reference:
//
// | Role    | posts      | comments   | users  | settings |
// |---------|-----------|-----------|--------|----------|
// | admin   | C,R,U,D  | C,R,U,D  | C,R,U,D| C,R,U,D |
// | editor  | C,R,U    | C,R,U    | R      | R        |
// | viewer  | R         | R         | R      | -        |
// | guest   | R         | -         | -      | -        |
//
// C = create, R = read, U = update, D = delete
// "-" means no access (do not include a Permission entry for that resource)
//
// Hint: Use `as const` for better type inference with literal types.

import { PermissionMatrix } from './q1-type-definitions.ts';

// TODO: Define the PERMISSION_MATRIX constant
// Each role should map to an array of Permission objects.
// Each Permission has a `resource` and an array of `actions`.
//
// Example structure for one role:
//   roleName: [
//     { resource: 'posts', actions: ['create', 'read'] },
//     { resource: 'comments', actions: ['read'] },
//   ]

const PERMISSION_MATRIX = {
  // Your code here
} as PermissionMatrix;

export { PERMISSION_MATRIX };
