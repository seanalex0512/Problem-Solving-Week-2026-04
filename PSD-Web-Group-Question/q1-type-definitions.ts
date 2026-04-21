// ============================================
// Question 1: Type Definitions
// ============================================
// Define the core types for the RBAC Permission System.
// Read each TODO carefully and replace placeholders with correct types.

// TODO: Define a union type for Role
// Valid roles: 'admin', 'editor', 'viewer', 'guest'
type Role = string; // Replace with correct union type

// TODO: Define a union type for Resource
// Valid resources: 'posts', 'comments', 'users', 'settings'
type Resource = string; // Replace with correct union type

// TODO: Define a union type for Action
// Valid actions: 'create', 'read', 'update', 'delete'
type Action = string; // Replace with correct union type

// TODO: Define the Permission type
// A Permission describes what actions are allowed on a specific resource.
// It should have:
//   - resource: Resource
//   - actions: readonly Action[]
type Permission = {
  resource: Resource;
  actions: readonly Action[];
};

// TODO: Define the PermissionMatrix type
// Maps each Role to a readonly array of Permission objects.
// Hint: Use Record<Role, readonly Permission[]>
type PermissionMatrix = Record<string, readonly Permission[]>;

// TODO: Define the PermissionManager interface
// The interface should declare the following members:
//   - readonly role: Role (getter)
//   - canPerform(resource: Resource, action: Action): boolean
//   - getPermissions(resource: Resource): readonly Action[]
//   - setRole(role: Role): void
interface PermissionManager {
  // Your code here
}

export { Role, Resource, Action, Permission, PermissionMatrix, PermissionManager };
