import apiClient from './api-client'
import type { ApiResponse } from './api-response'

export interface Role {
  id: number
  name: string
  description?: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface ApiPermission {
  id: number
  name: string
  description?: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Permission extends ApiPermission {
  module: string
}

export interface RoleWithPermissions extends Role {
  permissions: Permission[]
}

export interface CreateRoleRequest {
  name: string
  description?: string
}

export type UpdateRoleRequest = CreateRoleRequest

export interface CreatePermissionRequest {
  name: string
  description?: string
}

export type UpdatePermissionRequest = CreatePermissionRequest

export interface AssignPermissionToRoleRequest {
  permission_id: number
}

export interface AssignPermissionsToRoleRequest {
  permission_ids: number[]
}

function mapPermission(permission: ApiPermission): Permission {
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

  async getRoleById(id: number): Promise<Role> {
    const response = await apiClient.get<ApiResponse<Role>>(`/roles/${id}`)
    return response.data.data
  },

  async getRoleWithPermissions(id: number): Promise<RoleWithPermissions> {
    const [role, permissions] = await Promise.all([
      this.getRoleById(id),
      this.getRolePermissions(id),
    ])

    return { ...role, permissions }
  },

  async createRole(data: CreateRoleRequest): Promise<Role> {
    const response = await apiClient.post<ApiResponse<Role>>('/roles', data)
    return response.data.data
  },

  async updateRole(id: number, data: UpdateRoleRequest): Promise<Role> {
    const response = await apiClient.put<ApiResponse<Role>>(`/roles/${id}`, data)
    return response.data.data
  },

  async deleteRole(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/roles/${id}`)
    return response.data
  },

  async getAllPermissions(): Promise<Permission[]> {
    const response = await apiClient.get<ApiResponse<ApiPermission[]>>('/permissions')
    return response.data.data.map(mapPermission)
  },

  async getPermissionById(id: number): Promise<Permission> {
    const response = await apiClient.get<ApiResponse<ApiPermission>>(`/permissions/${id}`)
    return mapPermission(response.data.data)
  },

  async createPermission(data: CreatePermissionRequest): Promise<Permission> {
    const response = await apiClient.post<ApiResponse<ApiPermission>>('/permissions', data)
    return mapPermission(response.data.data)
  },

  async updatePermission(id: number, data: UpdatePermissionRequest): Promise<Permission> {
    const response = await apiClient.put<ApiResponse<ApiPermission>>(`/permissions/${id}`, data)
    return mapPermission(response.data.data)
  },

  async deletePermission(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/permissions/${id}`)
    return response.data
  },

  async assignPermissionToRole(roleId: number, data: AssignPermissionToRoleRequest): Promise<ApiResponse<null>> {
    const response = await apiClient.post<ApiResponse<null>>(`/roles/${roleId}/permissions`, data)
    return response.data
  },

  async assignPermissionsToRole(roleId: number, data: AssignPermissionsToRoleRequest): Promise<void> {
    const currentPermissions = await this.getRolePermissions(roleId)
    const currentIds = new Set(currentPermissions.map((permission) => permission.id))
    const targetIds = new Set(data.permission_ids)

    const permissionIdsToAdd = data.permission_ids.filter((permissionId) => !currentIds.has(permissionId))
    const permissionIdsToRemove = currentPermissions
      .filter((permission) => !targetIds.has(permission.id))
      .map((permission) => permission.id)

    await Promise.all([
      ...permissionIdsToAdd.map((permissionId) =>
        this.assignPermissionToRole(roleId, { permission_id: permissionId })
      ),
      ...permissionIdsToRemove.map((permissionId) =>
        this.removePermissionFromRole(roleId, permissionId)
      ),
    ])
  },

  async getRolePermissions(roleId: number): Promise<Permission[]> {
    const response = await apiClient.get<ApiResponse<ApiPermission[]>>(`/roles/${roleId}/permissions`)
    return response.data.data.map(mapPermission)
  },

  async removePermissionFromRole(roleId: number, permissionId: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/roles/${roleId}/permissions/${permissionId}`)
    return response.data
  },
}
