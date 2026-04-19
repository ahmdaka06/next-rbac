import apiClient from './api-client'

interface ApiResponse<T> {
  statusCode: number
  status: 'success' | 'error'
  message: string
  data: T
  errors?: unknown
}

export interface Role {
  id: number
  name: string
  description?: string
  created_at: string
  updated_at: string
  deleted_at?: string | null
}

export interface Permission {
  id: number
  name: string
  description?: string
  created_at: string
  updated_at: string
  deleted_at?: string | null

  // frontend helper
  module: string
}

export interface RoleWithPermissions extends Role {
  permissions: Permission[]
}

export interface CreateRoleRequest {
  name: string
  description?: string
}

export interface UpdateRoleRequest {
  name: string
  description?: string
}

export interface CreatePermissionRequest {
  name: string
  description?: string
}

export interface UpdatePermissionRequest {
  name: string
  description?: string
}

export interface AssignPermissionsToRoleRequest {
  permission_ids: number[]
}

function mapPermission(permission: Omit<Permission, 'module'>): Permission {
  return {
    ...permission,
    module: permission.name.includes('.') ? permission.name.split('.')[0] : 'general',
  }
}

export const rbacService = {
  async getAllRoles(): Promise<Role[]> {
    const response = await apiClient.get<ApiResponse<Role[]>>('/roles')
    return response.data.data
  },

  async getRoleById(id: number): Promise<RoleWithPermissions> {
    const [roleResponse, permissionsResponse] = await Promise.all([
      apiClient.get<ApiResponse<Role>>(`/roles/${id}`),
      apiClient.get<ApiResponse<Omit<Permission, 'module'>[]>>(`/roles/${id}/permissions`),
    ])

    return {
      ...roleResponse.data.data,
      permissions: permissionsResponse.data.data.map(mapPermission),
    }
  },

  async createRole(data: CreateRoleRequest): Promise<Role> {
    const response = await apiClient.post<ApiResponse<Role>>('/roles', data)
    return response.data.data
  },

  async updateRole(id: number, data: UpdateRoleRequest): Promise<Role> {
    const response = await apiClient.put<ApiResponse<Role>>(`/roles/${id}`, data)
    return response.data.data
  },

  async deleteRole(id: number): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(`/roles/${id}`)
  },

  async getAllPermissions(): Promise<Permission[]> {
    const response = await apiClient.get<ApiResponse<Omit<Permission, 'module'>[]>>('/permissions')
    return response.data.data.map(mapPermission)
  },

  async getPermissionById(id: number): Promise<Permission> {
    const response = await apiClient.get<ApiResponse<Omit<Permission, 'module'>>>(`/permissions/${id}`)
    return mapPermission(response.data.data)
  },

  async createPermission(data: CreatePermissionRequest): Promise<Permission> {
    const response = await apiClient.post<ApiResponse<Omit<Permission, 'module'>>>('/permissions', data)
    return mapPermission(response.data.data)
  },

  async updatePermission(id: number, data: UpdatePermissionRequest): Promise<Permission> {
    const response = await apiClient.put<ApiResponse<Omit<Permission, 'module'>>>(`/permissions/${id}`, data)
    return mapPermission(response.data.data)
  },

  async deletePermission(id: number): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(`/permissions/${id}`)
  },

  async assignPermissionsToRole(roleId: number, data: AssignPermissionsToRoleRequest): Promise<void> {
    const currentPermissions = await this.getRolePermissions(roleId)
    const currentIds = new Set(currentPermissions.map((p) => p.id))
    const targetIds = new Set(data.permission_ids)

    const toAdd = data.permission_ids.filter((id) => !currentIds.has(id))
    const toRemove = currentPermissions
      .filter((p) => !targetIds.has(p.id))
      .map((p) => p.id)

    await Promise.all([
      ...toAdd.map((permissionId) =>
        apiClient.post<ApiResponse<null>>(`/roles/${roleId}/permissions`, {
          permission_id: permissionId,
        })
      ),
      ...toRemove.map((permissionId) =>
        apiClient.delete<ApiResponse<null>>(`/roles/${roleId}/permissions/${permissionId}`)
      ),
    ])
  },

  async getRolePermissions(roleId: number): Promise<Permission[]> {
    const response = await apiClient.get<ApiResponse<Omit<Permission, 'module'>[]>>(
      `/roles/${roleId}/permissions`
    )
    return response.data.data.map(mapPermission)
  },

  async removePermissionFromRole(roleId: number, permissionId: number): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(`/roles/${roleId}/permissions/${permissionId}`)
  },
}