'use client'

import { MainLayout } from '@/src/presentation/components/layout/main-layout'
import { ProtectedRoute } from '@/src/presentation/components/layout/protected-route'
import { useAuth } from '@/src/application/hooks/use-auth'
import { Card, CardHeader } from '@/src/presentation/components/ui/card'
import { Separator } from '@/src/presentation/components/ui/separator'

export function ProfileSettingsPage() {
    const { user } = useAuth()

    // Get user initials for avatar
    const getUserInitials = () => {
        if (!user?.name) return 'U'
        const names = user.name.split(' ')
        if (names.length >= 2) {
            return `${names[0][0]}${names[1][0]}`.toUpperCase()
        }
        return user.name.substring(0, 2).toUpperCase()
    }

    return (
        <ProtectedRoute>
            <MainLayout>
                <div className="space-y-6 pb-8">
                    {/* Page Header */}
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
                        <p className="text-muted-foreground mt-2">
                            View your authenticated account information
                        </p>
                    </div>

                    <Separator />

                    {/* User Info Card */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-semibold">
                                    {getUserInitials()}
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold">{user?.name || 'User Name'}</h2>
                                    <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
                                    {user?.role?.name && (
                                        <p className="text-xs text-muted-foreground mt-1">Role: {user.role.name}</p>
                                    )}
                                </div>
                            </div>
                        </CardHeader>
                    </Card>
                </div>
            </MainLayout>
        </ProtectedRoute>
    )
}
