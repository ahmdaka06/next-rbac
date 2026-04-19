import apiClient from './api-client'
import type { ApiResponse } from './api-response'

export interface UserRole {
  id: number
  name: string
  description?: string | null
  created_at?: string
  updated_at?: string
  deleted_at?: string | null
}

export interface User {
  id: number
  name: string
  email: string
  role_id: number
  role: UserRole
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface UserListParams {
  page?: number
  page_size?: number
  search?: string
  sort_by?: string
  sort_dir?: 'asc' | 'desc'
  deleted_at?: boolean
  role_id?: number
}

export interface UserListResponse {
  items: User[]
  total: number
  page: number
  page_size: number
  total_pages: number
}

export interface CreateUserRequest {
  name: string
  email: string
  password: string
  role_id: number
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  role_id?: number
}

function buildUserListQuery(params: UserListParams): string {
  const queryParams = new URLSearchParams()

  if (params.page) queryParams.set('page', params.page.toString())
  if (params.page_size) queryParams.set('page_size', params.page_size.toString())
  if (params.search) queryParams.set('search', params.search)
  if (params.sort_by) queryParams.set('sort_by', params.sort_by)
  if (params.sort_dir) queryParams.set('sort_dir', params.sort_dir)
  if (params.deleted_at !== undefined) queryParams.set('deleted_at', params.deleted_at ? 'true' : 'false')
  if (params.role_id) queryParams.set('role_id', params.role_id.toString())

  const query = queryParams.toString()
  return query ? `?${query}` : ''
}

export const userService = {
  async listUsers(params: UserListParams = {}): Promise<UserListResponse> {
    const response = await apiClient.get<ApiResponse<UserListResponse>>(`/users${buildUserListQuery(params)}`)
    return response.data.data
  },

  async getUser(id: number): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`)
    return response.data.data
  },

  async createUser(data: CreateUserRequest): Promise<User> {
    const response = await apiClient.post<ApiResponse<User>>('/users', data)
    return response.data.data
  },

  async updateUser(id: number, data: UpdateUserRequest): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(`/users/${id}`, data)
    return response.data.data
  },

  async deleteUser(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/users/${id}`)
    return response.data
  },
}
