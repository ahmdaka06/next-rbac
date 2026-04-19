import type { User as AuthUser } from '@/src/domain/services/auth.service'
import type { Permission, Role, RoleWithPermissions } from '@/src/domain/services/rbac.service'
import type { User, UserListResponse } from '@/src/domain/services/user.service'

const now = '2026-04-18T00:00:00Z'

export const MOCK_PERMISSIONS: Permission[] = [
  { id: 1, name: 'user.read', module: 'user', description: 'View users', created_at: now, updated_at: now, deleted_at: null },
  { id: 2, name: 'user.create', module: 'user', description: 'Create user', created_at: now, updated_at: now, deleted_at: null },
  { id: 3, name: 'user.update', module: 'user', description: 'Update user', created_at: now, updated_at: now, deleted_at: null },
  { id: 4, name: 'user.delete', module: 'user', description: 'Delete user', created_at: now, updated_at: now, deleted_at: null },
  { id: 5, name: 'role.read', module: 'role', description: 'View roles', created_at: now, updated_at: now, deleted_at: null },
  { id: 6, name: 'role.create', module: 'role', description: 'Create role', created_at: now, updated_at: now, deleted_at: null },
  { id: 7, name: 'role.update', module: 'role', description: 'Update role', created_at: now, updated_at: now, deleted_at: null },
  { id: 8, name: 'role.delete', module: 'role', description: 'Delete role', created_at: now, updated_at: now, deleted_at: null },
  { id: 9, name: 'permission.read', module: 'permission', description: 'View permissions', created_at: now, updated_at: now, deleted_at: null },
  { id: 10, name: 'permission.create', module: 'permission', description: 'Create permission', created_at: now, updated_at: now, deleted_at: null },
  { id: 11, name: 'permission.update', module: 'permission', description: 'Update permission', created_at: now, updated_at: now, deleted_at: null },
  { id: 12, name: 'permission.delete', module: 'permission', description: 'Delete permission', created_at: now, updated_at: now, deleted_at: null },
]

export const MOCK_ROLES: Role[] = [
  { id: 1, name: 'super_admin', description: 'Super Administrator', created_at: now, updated_at: now, deleted_at: null },
  { id: 2, name: 'admin', description: 'Administrator role', created_at: now, updated_at: now, deleted_at: null },
  { id: 3, name: 'user', description: 'Default user role', created_at: now, updated_at: now, deleted_at: null },
]

export const MOCK_ROLES_WITH_PERMISSIONS: RoleWithPermissions[] = [
  { ...MOCK_ROLES[0], permissions: [...MOCK_PERMISSIONS] },
  { ...MOCK_ROLES[1], permissions: MOCK_PERMISSIONS.filter((permission) => !permission.name.endsWith('.delete')) },
  { ...MOCK_ROLES[2], permissions: MOCK_PERMISSIONS.filter((permission) => permission.name.endsWith('.read')) },
]

export const MOCK_USER: AuthUser = {
  id: 1,
  name: 'Demo Admin',
  email: 'admin@gns-demo.com',
  role: {
    id: 1,
    name: 'super_admin',
  },
  permissions: MOCK_PERMISSIONS.map(({ id, name, description }) => ({ id, name, description: description ?? undefined })),
}

export const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Demo Admin',
    email: 'admin@gns-demo.com',
    role_id: 1,
    role: MOCK_ROLES[0],
    created_at: now,
    updated_at: now,
    deleted_at: null,
  },
  {
    id: 2,
    name: 'Budi Santoso',
    email: 'budi@gns-demo.com',
    role_id: 2,
    role: MOCK_ROLES[1],
    created_at: now,
    updated_at: now,
    deleted_at: null,
  },
  {
    id: 3,
    name: 'Siti Rahayu',
    email: 'siti@gns-demo.com',
    role_id: 3,
    role: MOCK_ROLES[2],
    created_at: now,
    updated_at: now,
    deleted_at: null,
  },
]

export function createMockUserListResponse(
  users: User[],
  page: number = 1,
  pageSize: number = 10
): UserListResponse {
  const start = (page - 1) * pageSize
  const items = users.slice(start, start + pageSize)

  return {
    items,
    total: users.length,
    page,
    page_size: pageSize,
    total_pages: Math.ceil(users.length / pageSize),
  }
}
