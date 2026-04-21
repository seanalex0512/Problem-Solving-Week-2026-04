// ============================================
// Shared Test Definitions
// Used by both the CLI runner and the web UI
// ============================================

import type { Permission, PermissionMatrix, PermissionManager } from './q1-type-definitions.ts';
import { PERMISSION_MATRIX } from './q2-permission-matrix.ts';
import {
  isAdmin,
  hasElevatedRole,
  isValidRole,
  isWriteAction,
} from './q3-type-guards.ts';
import { RBACPermissionManager } from './q4-implementation.ts';

type TestResult = {
  readonly name: string;
  readonly passed: boolean;
  readonly error?: string;
};

type QuestionResult = {
  readonly question: string;
  readonly title: string;
  readonly tests: readonly TestResult[];
};

function test(name: string, fn: () => boolean): TestResult {
  try {
    const passed = fn();
    return { name, passed };
  } catch (e) {
    return {
      name,
      passed: false,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

function arraysEqual(a: readonly string[], b: readonly string[]): boolean {
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.length === sortedB.length && sortedA.every((v, i) => v === sortedB[i]);
}

function findActions(
  matrix: typeof PERMISSION_MATRIX,
  role: keyof typeof PERMISSION_MATRIX,
  resource: string,
): readonly string[] | undefined {
  const perms = matrix[role];
  if (!perms) return undefined;
  const entry = perms.find((p) => p.resource === resource);
  return entry?.actions;
}

function runAllTests(): readonly QuestionResult[] {
  return [
    // ── Q1: Type Definitions ───────────────────────────────────
    {
      question: 'Q1',
      title: 'Type Definitions',
      tests: [
        test('Permission entries in matrix have resource and actions', () => {
          const allEntries = Object.values(PERMISSION_MATRIX).flat() as Permission[];
          return (
            allEntries.length > 0 &&
            allEntries.every(
              (p) => typeof p.resource === 'string' && Array.isArray(p.actions) && p.actions.length > 0,
            )
          );
        }),
        test('PermissionMatrix maps roles to Permission arrays', () => {
          const matrix: PermissionMatrix = PERMISSION_MATRIX;
          const roles = ['admin', 'editor', 'viewer', 'guest'];
          return roles.every(
            (role) =>
              Array.isArray(matrix[role]) &&
              matrix[role].every(
                (p) => typeof p.resource === 'string' && Array.isArray(p.actions),
              ),
          );
        }),
        test('PermissionManager setRole updates the role property', () => {
          const manager: PermissionManager = new RBACPermissionManager('guest') as unknown as PermissionManager;
          const before = (manager as unknown as Record<string, unknown>)['role'];
          (manager as unknown as { setRole: (r: string) => void }).setRole('admin');
          const after = (manager as unknown as Record<string, unknown>)['role'];
          return before === 'guest' && after === 'admin';
        }),
      ],
    },

    // ── Q2: Permission Matrix ──────────────────────────────────
    {
      question: 'Q2',
      title: 'Permission Matrix',
      tests: [
        test('Admin has CRUD on all resources', () => {
          const crud = ['create', 'read', 'update', 'delete'];
          return (
            arraysEqual([...(findActions(PERMISSION_MATRIX, 'admin', 'posts') ?? [])], crud) &&
            arraysEqual([...(findActions(PERMISSION_MATRIX, 'admin', 'comments') ?? [])], crud) &&
            arraysEqual([...(findActions(PERMISSION_MATRIX, 'admin', 'users') ?? [])], crud) &&
            arraysEqual([...(findActions(PERMISSION_MATRIX, 'admin', 'settings') ?? [])], crud)
          );
        }),
        test('Editor has create/read/update on posts (no delete)', () => {
          const actions = findActions(PERMISSION_MATRIX, 'editor', 'posts');
          if (!actions) return false;
          return (
            actions.includes('create') &&
            actions.includes('read') &&
            actions.includes('update') &&
            !actions.includes('delete')
          );
        }),
        test('Viewer has read-only on comments', () => {
          const actions = findActions(PERMISSION_MATRIX, 'viewer', 'comments');
          if (!actions) return false;
          return actions.length === 1 && actions[0] === 'read';
        }),
        test('Guest has read on posts only, no settings access', () => {
          const postActions = findActions(PERMISSION_MATRIX, 'guest', 'posts');
          const settingsActions = findActions(PERMISSION_MATRIX, 'guest', 'settings');
          return (
            postActions !== undefined &&
            postActions.length === 1 &&
            postActions[0] === 'read' &&
            settingsActions === undefined
          );
        }),
      ],
    },

    // ── Q3: Type Guards ────────────────────────────────────────
    {
      question: 'Q3',
      title: 'Type Guards',
      tests: [
        test('isAdmin returns true for admin, false for others', () => {
          return (
            isAdmin('admin') === true &&
            isAdmin('editor') === false &&
            isAdmin('viewer') === false &&
            isAdmin('guest') === false
          );
        }),
        test('hasElevatedRole returns true for admin and editor only', () => {
          return (
            hasElevatedRole('admin') === true &&
            hasElevatedRole('editor') === true &&
            hasElevatedRole('viewer') === false &&
            hasElevatedRole('guest') === false
          );
        }),
        test('isValidRole accepts valid roles, rejects invalid strings', () => {
          return (
            isValidRole('admin') &&
            isValidRole('editor') &&
            isValidRole('viewer') &&
            isValidRole('guest') &&
            !isValidRole('superuser') &&
            !isValidRole('')
          );
        }),
        test('isWriteAction identifies create/update/delete but not read', () => {
          return (
            isWriteAction('create') === true &&
            isWriteAction('update') === true &&
            isWriteAction('delete') === true &&
            isWriteAction('read') === false
          );
        }),
      ],
    },

    // ── Q4: Implementation ─────────────────────────────────────
    {
      question: 'Q4',
      title: 'Implementation',
      tests: [
        test('Admin can perform CRUD on any resource', () => {
          const admin = new RBACPermissionManager('admin');
          return (
            admin.canPerform('posts', 'create') &&
            admin.canPerform('users', 'delete') &&
            admin.canPerform('settings', 'update')
          );
        }),
        test('Guest can read posts but cannot delete them', () => {
          const guest = new RBACPermissionManager('guest');
          return (
            guest.canPerform('posts', 'read') === true &&
            guest.canPerform('posts', 'delete') === false
          );
        }),
        test('setRole changes permissions dynamically', () => {
          const manager = new RBACPermissionManager('guest');
          const guestCanRead = manager.canPerform('users', 'read');
          manager.setRole('admin');
          const adminCanRead = manager.canPerform('users', 'read');
          return guestCanRead === false && adminCanRead === true && manager.role === 'admin';
        }),
        test('getPermissions returns correct actions for role', () => {
          const editor = new RBACPermissionManager('editor');
          const perms = editor.getPermissions('posts');
          return (
            perms.includes('create') &&
            perms.includes('read') &&
            perms.includes('update') &&
            !perms.includes('delete')
          );
        }),
      ],
    },
  ];
}

export { TestResult, QuestionResult, runAllTests };
