'use client';

import { UserProfile } from '@/components/profile/UserProfile';
import { ThemedCard } from '@/components/ui/themed-card';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedPage } from '@/components/ui/themed-page';
import { useDesign } from '@/hooks/UseDesign';
import { Github, Bell, Shield, Database, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function SettingsPage() {
    const { logout } = useAuth();
    const { theme, cn } = useDesign();

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            logout();
        }
    };

    return (
        <ThemedPage
            title="Settings"
            subtitle="Manage your account settings and preferences"
        >
            <div className={theme.spacing.section}>
                {/* User Profile Section */}
                <UserProfile />

                {/* Integrations Section */}
                <ThemedCard variant="base">
                    <div className="p-6">
                        <div className="mb-6">
                            <ThemedText variant="h3" className="flex items-center gap-2 mb-2">
                                <Github className="h-5 w-5 text-blue-600" />
                                Connected Services
                            </ThemedText>
                            <ThemedText variant="bodySecondary">
                                Manage your connected accounts and integrations
                            </ThemedText>
                        </div>

                        <div className={theme.spacing.stack}>
                            <div className={cn(
                                "flex items-center justify-between p-4 border rounded-lg",
                                theme.colors.border,
                                theme.colors.surface
                            )}>
                                <div className="flex items-center space-x-3">
                                    <Github className="h-8 w-8 text-gray-700" />
                                    <div>
                                        <ThemedText variant="h4">GitHub</ThemedText>
                                        <ThemedText variant="bodySecondary">
                                            Sync your repositories and commits
                                        </ThemedText>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="flex items-center space-x-1 text-green-600">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <ThemedText variant="caption">Connected</ThemedText>
                                    </div>
                                    <ThemedButton variant="ghost" className="text-sm px-3 py-1">
                                        Configure
                                    </ThemedButton>
                                </div>
                            </div>

                            <div className={cn(
                                "flex items-center justify-between p-4 border rounded-lg",
                                theme.colors.border,
                                theme.colors.bgSecondary
                            )}>
                                <div className="flex items-center space-x-3">
                                    <Bell className="h-8 w-8 text-gray-400" />
                                    <div>
                                        <ThemedText variant="h4" className="text-gray-500">More integrations</ThemedText>
                                        <ThemedText variant="bodySecondary" className="text-gray-400">
                                            Coming soon - Udemy, Calendar, and more
                                        </ThemedText>
                                    </div>
                                </div>
                                <ThemedButton variant="ghost" className="text-sm px-3 py-1" disabled>
                                    Coming Soon
                                </ThemedButton>
                            </div>
                        </div>
                    </div>
                </ThemedCard>

                {/* Notifications Section */}
                <ThemedCard variant="base">
                    <div className="p-6">
                        <div className="mb-6">
                            <ThemedText variant="h3" className="flex items-center gap-2 mb-2">
                                <Bell className="h-5 w-5 text-blue-600" />
                                Notifications
                            </ThemedText>
                            <ThemedText variant="bodySecondary">
                                Configure how you want to be notified
                            </ThemedText>
                        </div>

                        <div className={theme.spacing.stack}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <ThemedText variant="h4">Activity Updates</ThemedText>
                                    <ThemedText variant="bodySecondary">
                                        Get notified about your coding activities
                                    </ThemedText>
                                </div>
                                <input
                                    type="checkbox"
                                    defaultChecked
                                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <ThemedText variant="h4">Weekly Reports</ThemedText>
                                    <ThemedText variant="bodySecondary">
                                        Receive weekly productivity summaries
                                    </ThemedText>
                                </div>
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <ThemedText variant="h4">AI Insights</ThemedText>
                                    <ThemedText variant="bodySecondary">
                                        Get AI-powered learning recommendations
                                    </ThemedText>
                                </div>
                                <input
                                    type="checkbox"
                                    defaultChecked
                                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </ThemedCard>

                {/* Data & Privacy Section */}
                <ThemedCard variant="base">
                    <div className="p-6">
                        <div className="mb-6">
                            <ThemedText variant="h3" className="flex items-center gap-2 mb-2">
                                <Shield className="h-5 w-5 text-blue-600" />
                                Data & Privacy
                            </ThemedText>
                            <ThemedText variant="bodySecondary">
                                Control your data and privacy settings
                            </ThemedText>
                        </div>

                        <div className={theme.spacing.stack}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <ThemedText variant="h4">Data Export</ThemedText>
                                    <ThemedText variant="bodySecondary">
                                        Download all your data in JSON format
                                    </ThemedText>
                                </div>
                                <ThemedButton variant="ghost" className="text-sm px-3 py-1">
                                    <Database className="h-4 w-4 mr-2" />
                                    Export Data
                                </ThemedButton>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <ThemedText variant="h4">Delete Account</ThemedText>
                                    <ThemedText variant="bodySecondary">
                                        Permanently delete your account and all data
                                    </ThemedText>
                                </div>
                                <ThemedButton variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50 text-sm px-3 py-1">
                                    Delete Account
                                </ThemedButton>
                            </div>
                        </div>
                    </div>
                </ThemedCard>

                {/* Logout Section */}
                <ThemedCard variant="base" className="border-red-200">
                    <div className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <ThemedText variant="h4" className="text-red-700">Sign Out</ThemedText>
                                <ThemedText variant="bodySecondary" className="text-red-600">
                                    Sign out of your account on this device
                                </ThemedText>
                            </div>
                            <ThemedButton
                                variant="ghost"
                                onClick={handleLogout}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50 text-sm px-3 py-1"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Sign Out
                            </ThemedButton>
                        </div>
                    </div>
                </ThemedCard>
            </div>
        </ThemedPage>
    );
}