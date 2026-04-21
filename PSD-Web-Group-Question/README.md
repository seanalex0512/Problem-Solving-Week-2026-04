# TypeScript RBAC Permission System Challenge

**Difficulty:** Intermediate
**Time Limit:** 40 minutes
**Group Size:** 2-3 students

---

## Problem Statement

Your team needs to build a **type-safe Role-Based Access Control (RBAC)** system in TypeScript. An RBAC system controls what actions users with different roles can perform on various resources.

You will implement a permission system for a **Content Management Platform** with the following roles, resources, and actions:

### Roles
- `admin` — Full system access
- `editor` — Can create and modify content
- `viewer` — Read-only access to most resources
- `guest` — Minimal access

### Resources
- `posts` — Blog posts / articles
- `comments` — User comments
- `users` — User accounts
- `settings` — System configuration

### Actions
- `create` — Create new items
- `read` — View / read items
- `update` — Modify existing items
- `delete` — Remove items

### Permission Matrix

| Role    | posts      | comments   | users  | settings |
|---------|-----------|-----------|--------|----------|
| admin   | C,R,U,D  | C,R,U,D  | C,R,U,D| C,R,U,D |
| editor  | C,R,U    | C,R,U    | R      | R        |
| viewer  | R         | R         | R      | —        |
| guest   | R         | —         | —      | —        |

**C** = create, **R** = read, **U** = update, **D** = delete, **—** = no access

---

## Project Structure

| File | Description |
|------|-------------|
| [q1-type-definitions.ts](q1-type-definitions.ts) | Define types, interfaces, and type aliases |
| [q2-permission-matrix.ts](q2-permission-matrix.ts) | Define the permission matrix constant |
| [q3-type-guards.ts](q3-type-guards.ts) | Implement 4 type guard functions |
| [q4-implementation.ts](q4-implementation.ts) | Implement the RBACPermissionManager class |
| [test-cases.ts](test-cases.ts) | Shared test definitions (do not modify) |
| [tests.ts](tests.ts) | CLI test runner (do not modify) |
| [server.ts](server.ts) | Live web UI server (do not modify) |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the live test UI:
   ```bash
   npm run dev
   ```
   Then open [http://localhost:3000](http://localhost:3000) in your browser.

3. Edit the `q1`–`q4` files in your editor. Every time you save, the web UI updates automatically.

### Alternative: CLI Testing

```bash
# Run tests in terminal
npm run test

# Type-check only
npm run typecheck

# Both
npm run check
```

---

## Scoring

| Component | Points |
|-----------|--------|
| Challenge Results (test cases) | 15 |
| **Total per member** | **15** |
| Cross-semester collaboration bonus | +10 |
| **Max with bonus** | **25** |

There are **15 test cases** across Q1–Q4. Passing all 15 earns the full **15 challenge result points**.

> The +10 bonus is awarded if your group collaborates with students from a different semester.

The live UI at [http://localhost:3000](http://localhost:3000) shows your progress in real time.

---

## Questions Overview

### Question 1: Type Definitions _(3 tests)_
Define the core types in [q1-type-definitions.ts](q1-type-definitions.ts):
- Replace `string` placeholders with proper union types for `Role`, `Resource`, `Action`
- Complete the `PermissionMatrix` type using `Record`
- Define the `PermissionManager` interface with the required methods

### Question 2: Permission Matrix _(4 tests)_
Define the permission data in [q2-permission-matrix.ts](q2-permission-matrix.ts):
- Map each role to its allowed actions per resource
- Follow the permission matrix table above exactly
- Use `as const` for type inference

### Question 3: Type Guards _(4 tests)_
Implement 4 type guard functions in [q3-type-guards.ts](q3-type-guards.ts):
- `isAdmin`, `hasElevatedRole`
- `isValidRole`, `isWriteAction`

### Question 4: Implementation _(4 tests)_
Implement the `RBACPermissionManager` class in [q4-implementation.ts](q4-implementation.ts):
- `canPerform()` — check permissions against the matrix
- `getPermissions()` — return allowed actions for a resource
- `setRole()` — change the active role

---

## Tips

- Start with **Q1** — other files depend on these types
- Work in order: Q1 → Q2 → Q3 → Q4
- Divide the work: one person on types + matrix, one on guards, one on implementation
- Use `as const` for literal types in the permission matrix
- Remember to return **copies** of arrays (not references) to prevent mutation
- Keep the live UI open — it updates on every save

Good luck!
