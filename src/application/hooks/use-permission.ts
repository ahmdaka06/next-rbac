import { useAuthStore } from '@/src/infrastructure/stores/auth-store'

type UserPermission = {
  id: number
  name: string
  description?: string
}

type AuthUser = {
  id: number
  name: string
  email: string
  role_id: number
  role: string
  permissions: UserPermission[]
}

/**
 * Hook for permission checking
 */
export function usePermission() {
  const { user } = useAuthStore() as { user: AuthUser | null }

  /**
   * Check if user has a specific permission
   */
  const hasPermission = (permission: string): boolean => {
    if (!user?.permissions?.length) return false
    return user.permissions.some((p) => p.name === permission)
  }

  /**
   * Check if user has any of the specified permissions
   */
  const hasAnyPermission = (permissions: string[]): boolean => {
    if (!user?.permissions?.length) return false
    return permissions.some((permission) =>
      user.permissions.some((p) => p.name === permission)
    )
  }

  /**
   * Check if user has all specified permissions
   */
  const hasAllPermissions = (permissions: string[]): boolean => {
    if (!user?.permissions?.length) return false
    return permissions.every((permission) =>
      user.permissions.some((p) => p.name === permission)
    )
  }

  /**
   * Check if user has a specific role
   */
  const hasRole = (role: string): boolean => {
    if (!user?.role) return false
    return user.role === role
  }

  /**
   * Check if user has any of the specified roles
   */
  const hasAnyRole = (roles: string[]): boolean => {
    if (!user?.role) return false
    return roles.includes(user.role)
  }

  /**
   * Check if user is admin
   */
  const isAdmin = (): boolean => {
    return hasAnyRole(['super_admin', 'admin'])
  }

  /**
   * Check if user is super admin
   */
  const isSuperAdmin = (): boolean => {
    return hasRole('super_admin')
  }

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    hasAnyRole,
    isAdmin,
    isSuperAdmin,
  }
}