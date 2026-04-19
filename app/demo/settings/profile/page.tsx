'use client';

import { DemoMainLayout } from '@/src/lib/demo/demo-main-layout';
import { useDemoContext } from '@/src/lib/demo/demo-context';
import { Card, CardHeader } from '@/src/presentation/components/ui/card';
import { Separator } from '@/src/presentation/components/ui/separator';

export default function DemoProfilePage() {
    const { user } = useDemoContext();

    const getUserInitials = () => {
        if (!user?.name) return 'U';
        const names = user.name.split(' ');
        if (names.length >= 2) return `${names[0][0]}${names[1][0]}`.toUpperCase();
        return user.name.substring(0, 2).toUpperCase();
    };

    return (
        <DemoMainLayout>
            <div className="space-y-6 pb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
                    <p className="text-muted-foreground mt-2">View the authenticated demo user returned by /auth/me</p>
                </div>

                <Separator />

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-semibold">
                                {getUserInitials()}
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold">{user.name}</h2>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                <p className="text-xs text-muted-foreground mt-1">Role: {user.role.name}</p>
                            </div>
                        </div>
                    </CardHeader>
                </Card>
            </div>
        </DemoMainLayout>
    );
}
