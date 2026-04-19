import { useAuthStore } from '@/src/infrastructure/stores/auth-store'
import type { Role, User } from '@/src/domain/services/auth.service'

function getRoleName(role: Role | string | undefined): string | undefined {
  return typeof role === 'string' ? role : role?.name
}

/**
 * Hook for permission checking
 */
export function usePermission() {
  const { user } = useAuthStore() as { user: (User & { role: Role | string }) | null }

  /**
   * Check if user has a specific permission
   */
  const hasPermission = (permission: string): boolean => {
    const userPermissions = user?.permissions ?? []
    return userPermissions.some((p) => p.name === permission)
  }

  /**
   * Check if user has any of the specified permissions
   */
  const hasAnyPermission = (permissions: string[]): boolean => {
    const userPermissions = user?.permissions ?? []
    if (!userPermissions.length) return false
    return permissions.some((permission) =>
      userPermissions.some((p) => p.name === permission)
    )
  }

  /**
   * Check if user has all specified permissions
   */
  const hasAllPermissions = (permissions: string[]): boolean => {
    const userPermissions = user?.permissions ?? []
    if (!userPermissions.length) return false
    return permissions.every((permission) =>
      userPermissions.some((p) => p.name === permission)
    )
  }

  /**
   * Check if user has a specific role
   */
  const hasRole = (role: string): boolean => {
    if (!user?.role) return false
    return getRoleName(user.role) === role
  }

  /**
   * Check if user has any of the specified roles
   */
  const hasAnyRole = (roles: string[]): boolean => {
    if (!user?.role) return false
    const roleName = getRoleName(user.role)
    return !!roleName && roles.includes(roleName)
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
