import type { AuthResponse, LoginRequest, LogoutResponse, ProfileResponse, RefreshTokenRequest, RegisterRequest } from '@/src/domain/services/auth.service'
import type { CreateUserRequest, UpdateUserRequest, User, UserListParams, UserListResponse } from '@/src/domain/services/user.service'
import type { ApiResponse } from '@/src/domain/services/api-response'
import type {
  AssignPermissionToRoleRequest,
  AssignPermissionsToRoleRequest,
  CreatePermissionRequest,
  CreateRoleRequest,
  Permission,
  Role,
  RoleWithPermissions,
  UpdatePermissionRequest,
  UpdateRoleRequest,
} from '@/src/domain/services/rbac.service'
import { MOCK_PERMISSIONS, MOCK_ROLES, MOCK_ROLES_WITH_PERMISSIONS, MOCK_USER, MOCK_USERS, createMockUserListResponse } from './mock-data'

const delay = (ms: number = 400) => new Promise((resolve) => setTimeout(resolve, ms))

let demoUsers = [...MOCK_USERS]
let demoRoles = [...MOCK_ROLES]
let demoPermissions = [...MOCK_PERMISSIONS]
let demoRolesWithPermissions = [...MOCK_ROLES_WITH_PERMISSIONS]
let nextUserId = 100
let nextRoleId = 100
let nextPermissionId = 100

function success<T>(data: T, message = 'success', statusCode = 200): ApiResponse<T> {
  return {
    statusCode,
    status: 'success',
    message,
    data,
  }
}

function getRole(roleId: number): Role {
  const role = demoRoles.find((item) => item.id === roleId)
  if (!role) throw new Error('Role not found')
  return role
}

function mapPermissionModule(permission: Omit<Permission, 'module'>): Permission {
  return {
    ...permission,
    module: permission.name.includes('.') ? permission.name.split('.')[0] : 'general',
  }
}

export function resetDemoData() {
  demoUsers = [...MOCK_USERS]
  demoRoles = [...MOCK_ROLES]
  demoPermissions = [...MOCK_PERMISSIONS]
  demoRolesWithPermissions = [...MOCK_ROLES_WITH_PERMISSIONS]
  nextUserId = 100
  nextRoleId = 100
  nextPermissionId = 100
}

export const mockAuthService = {
  async login(_data: LoginRequest): Promise<AuthResponse> {
    void _data
    await delay(500)
    return success({
      user: MOCK_USER,
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
    }, 'login success')
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    await delay(500)
    return success({
      user: { ...MOCK_USER, name: data.name, email: data.email },
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
    }, 'Register success', 201)
  },

  async refreshToken(_data: RefreshTokenRequest): Promise<AuthResponse> {
    void _data
    await delay(200)
    return success({
      user: MOCK_USER,
      accessToken: 'demo-access-token-refreshed',
      refreshToken: 'demo-refresh-token-refreshed',
    }, 'token refreshed')
  },

  async logout(_data: RefreshTokenRequest): Promise<LogoutResponse> {
    void _data
    await delay(200)
    return success(null, 'logout success')
  },

  async me(): Promise<ProfileResponse> {
    await delay(300)
    return success({ user: MOCK_USER })
  },
}

export const mockUserService = {
  async listUsers(params: UserListParams = {}): Promise<UserListResponse> {
    await delay(400)
    let filtered = [...demoUsers]

    if (params.search) {
      const query = params.search.toLowerCase()
      filtered = filtered.filter((user) =>
        user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
      )
    }

    if (params.role_id) {
      filtered = filtered.filter((user) => user.role_id === params.role_id)
    }

    if (params.deleted_at !== undefined) {
      filtered = filtered.filter((user) => Boolean(user.deleted_at) === params.deleted_at)
    }

    if (params.sort_by) {
      filtered.sort((a, b) => {
        const aValue = String(a[params.sort_by as keyof User] ?? '')
        const bValue = String(b[params.sort_by as keyof User] ?? '')
        const comparison = aValue.localeCompare(bValue)
        return params.sort_dir === 'desc' ? -comparison : comparison
      })
    }

    return createMockUserListResponse(filtered, params.page || 1, params.page_size || 10)
  },

  async getUser(id: number): Promise<User> {
    await delay(300)
    const user = demoUsers.find((item) => item.id === id)
    if (!user) throw new Error('User not found')
    return user
  },

  async createUser(data: CreateUserRequest): Promise<User> {
    await delay(500)
    const role = getRole(data.role_id)
    const timestamp = new Date().toISOString()
    const newUser: User = {
      id: nextUserId++,
      name: data.name,
      email: data.email,
      role_id: data.role_id,
      role,
      created_at: timestamp,
      updated_at: timestamp,
      deleted_at: null,
    }

    demoUsers = [newUser, ...demoUsers]
    return newUser
  },

  async updateUser(id: number, data: UpdateUserRequest): Promise<User> {
    await delay(400)
    const index = demoUsers.findIndex((user) => user.id === id)
    if (index === -1) throw new Error('User not found')

    const role = data.role_id ? getRole(data.role_id) : demoUsers[index].role
    const updated: User = {
      ...demoUsers[index],
      ...data,
      role_id: data.role_id ?? demoUsers[index].role_id,
      role,
      updated_at: new Date().toISOString(),
    }

    demoUsers[index] = updated
    demoUsers = [...demoUsers]
    return updated
  },

  async deleteUser(id: number): Promise<ApiResponse<null>> {
    await delay(400)
    demoUsers = demoUsers.filter((user) => user.id !== id)
    return success(null, 'user deleted successfully')
  },
}

export const mockRbacService = {
  async getAllRoles(): Promise<Role[]> {
    await delay(300)
    return [...demoRoles]
  },

  async getRoleById(id: number): Promise<Role> {
    await delay(300)
    return getRole(id)
  },

  async getRoleWithPermissions(id: number): Promise<RoleWithPermissions> {
    await delay(300)
    const role = getRole(id)
    const roleWithPermissions = demoRolesWithPermissions.find((item) => item.id === id)
    return {
      ...role,
      permissions: roleWithPermissions?.permissions ?? [],
    }
  },

  async createRole(data: CreateRoleRequest): Promise<Role> {
    await delay(400)
    const timestamp = new Date().toISOString()
    const newRole: Role = {
      id: nextRoleId++,
      name: data.name,
      description: data.description,
      created_at: timestamp,
      updated_at: timestamp,
      deleted_at: null,
    }

    demoRoles = [...demoRoles, newRole]
    demoRolesWithPermissions = [...demoRolesWithPermissions, { ...newRole, permissions: [] }]
    return newRole
  },

  async updateRole(id: number, data: UpdateRoleRequest): Promise<Role> {
    await delay(400)
    const index = demoRoles.findIndex((role) => role.id === id)
    if (index === -1) throw new Error('Role not found')

    demoRoles[index] = { ...demoRoles[index], ...data, updated_at: new Date().toISOString() }
    demoRoles = [...demoRoles]
    demoRolesWithPermissions = demoRolesWithPermissions.map((role) =>
      role.id === id ? { ...role, ...data, updated_at: demoRoles[index].updated_at } : role
    )
    return demoRoles[index]
  },

  async deleteRole(id: number): Promise<ApiResponse<null>> {
    await delay(400)
    demoRoles = demoRoles.filter((role) => role.id !== id)
    demoRolesWithPermissions = demoRolesWithPermissions.filter((role) => role.id !== id)
    return success(null, 'role deleted successfully')
  },

  async getAllPermissions(): Promise<Permission[]> {
    await delay(300)
    return [...demoPermissions]
  },

  async getPermissionById(id: number): Promise<Permission> {
    await delay(200)
    const permission = demoPermissions.find((item) => item.id === id)
    if (!permission) throw new Error('Permission not found')
    return permission
  },

  async createPermission(data: CreatePermissionRequest): Promise<Permission> {
    await delay(400)
    const timestamp = new Date().toISOString()
    const newPermission = mapPermissionModule({
      id: nextPermissionId++,
      name: data.name,
      description: data.description,
      created_at: timestamp,
      updated_at: timestamp,
      deleted_at: null,
    })

    demoPermissions = [...demoPermissions, newPermission]
    return newPermission
  },

  async updatePermission(id: number, data: UpdatePermissionRequest): Promise<Permission> {
    await delay(400)
    const index = demoPermissions.findIndex((permission) => permission.id === id)
    if (index === -1) throw new Error('Permission not found')

    demoPermissions[index] = mapPermissionModule({
      ...demoPermissions[index],
      ...data,
      updated_at: new Date().toISOString(),
    })
    demoPermissions = [...demoPermissions]
    return demoPermissions[index]
  },

  async deletePermission(id: number): Promise<ApiResponse<null>> {
    await delay(400)
    demoPermissions = demoPermissions.filter((permission) => permission.id !== id)
    return success(null, 'permission deleted successfully')
  },

  async assignPermissionToRole(_roleId: number, _data: AssignPermissionToRoleRequest): Promise<ApiResponse<null>> {
    void _roleId
    void _data
    await delay(200)
    return success(null, 'permission assigned to role successfully')
  },

  async assignPermissionsToRole(roleId: number, data: AssignPermissionsToRoleRequest): Promise<void> {
    await delay(400)
    const index = demoRolesWithPermissions.findIndex((role) => role.id === roleId)
    if (index === -1) return

    const permissions = demoPermissions.filter((permission) => data.permission_ids.includes(permission.id))
    demoRolesWithPermissions[index] = { ...demoRolesWithPermissions[index], permissions }
    demoRolesWithPermissions = [...demoRolesWithPermissions]
  },

  async getRolePermissions(roleId: number): Promise<Permission[]> {
    await delay(300)
    const role = demoRolesWithPermissions.find((item) => item.id === roleId)
    return role?.permissions ?? []
  },

  async removePermissionFromRole(roleId: number, permissionId: number): Promise<ApiResponse<null>> {
    await delay(200)
    const index = demoRolesWithPermissions.findIndex((role) => role.id === roleId)
    if (index !== -1) {
      demoRolesWithPermissions[index] = {
        ...demoRolesWithPermissions[index],
        permissions: demoRolesWithPermissions[index].permissions.filter((permission) => permission.id !== permissionId),
      }
    }
    return success(null, 'permission removed from role successfully')
  },
}
