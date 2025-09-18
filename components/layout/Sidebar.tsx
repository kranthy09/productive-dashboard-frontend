// components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDesign } from '@/hooks/UseDesign';
import { ThemedButton } from '../ui/themed-button';
import {
    LayoutDashboard,
    FileText,
    Activity,
    Settings,
    Menu,
    X,
    Github,
    Brain,
    Loader2
} from 'lucide-react';

interface SidebarItem {
    title: string;
    href: string;
    icon: React.ElementType;
    badge?: number;
}

const sidebarItems: SidebarItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Notes',
        href: '/notes',
        icon: FileText,
    },
    {
        title: 'Activity',
        href: '/activity',
        icon: Activity,
    },
];

export function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { theme, compose, cn } = useDesign();

    const [isConnected, setIsConnected] = useState(false);
    const [loading, setGitHubLoading] = useState(false);

    const GitHubConnectionStatus = () => {
        if (loading) {
            return (
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Checking...</span>
                </div>
            );
        }

        return (
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                <Github className="h-3 w-3" />
                <span>{isConnected ? 'Connected' : 'Not Connected'}</span>
                <span
                    className={cn(
                        "h-2 w-2 rounded-full",
                        isConnected ? "bg-green-500" : "bg-gray-400"
                    )}
                />
            </div>
        );
    };

    return (
        <>
            {/* Mobile menu button */}
            <ThemedButton
                variant="ghost"
                className="fixed top-4 left-4 z-50 md:hidden"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </ThemedButton>

            {/* Sidebar */}
            <aside
                className={cn(
                    theme.layout.sidebar,
                    "transform transition-transform duration-300 ease-in-out",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    "md:translate-x-0"
                )}
            >
                <div className="flex h-full flex-col">
                    {/* Logo/Brand */}
                    <div className={cn(
                        "flex h-16 items-center border-b px-6",
                        theme.colors.surface,
                        theme.colors.textPrimary
                    )}>
                        <Brain className="mr-2 h-6 w-6 text-blue-600" />
                        <span className={cn(theme.text('h4'), "text-blue-600")}>Productivity AI</span>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 px-3 py-4">
                        {sidebarItems.map((item) => {
                            const isActive = pathname === item.href ||
                                (item.href !== '/dashboard' && pathname.startsWith(item.href));

                            return (
                                <Link key={item.href} href={item.href}>
                                    <div className={compose.sidebarItem(isActive)}>
                                        <item.icon className="h-4 w-4 mr-4" />
                                        <span>{item.title}</span>
                                        {item.badge && (
                                            <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                                                {item.badge}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom actions */}
                    <div className={cn(
                        "border-t p-3 space-y-3",
                        theme.colors.surface
                    )}>
                        {/* Settings Link */}
                        <Link href="/settings">
                            <ThemedButton
                                variant="ghost"
                                className={compose.sidebarItem(pathname === '/settings')}
                                onClick={() => setIsOpen(false)}
                            >
                                <Settings className="mr-2 h-4 w-4" />
                                Settings
                            </ThemedButton>
                        </Link>

                        {/* GitHub Connection Status */}
                        <div className="px-2 mt-3">
                            <GitHubConnectionStatus />
                        </div>

                        {/* App Version */}
                        <div className={cn(
                            "text-center text-xs pt-2",
                            theme.colors.textMuted
                        )}>
                            v1.0.0-beta
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}