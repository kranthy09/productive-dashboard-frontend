'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedCard } from '@/components/ui/themed-card';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedInput } from '@/components/ui/themed-input';
import { useDesign } from '@/hooks/UseDesign';
import { User, Mail, Calendar, Edit3, Save, X } from 'lucide-react';

export function UserProfile() {
    const { user } = useAuth();
    const { theme, cn } = useDesign();
    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(user?.full_name || '');
    const [editedEmail, setEditedEmail] = useState(user?.email || '');

    if (!user) {
        return (
            <ThemedCard>
                <div className="flex items-center justify-center py-8">
                    <ThemedText variant="bodySecondary">Please log in to view your profile</ThemedText>
                </div>
            </ThemedCard>
        );
    }

    const handleSave = async () => {
        console.log('Saving profile:', { name: editedName, email: editedEmail });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedName(user?.full_name || '');
        setEditedEmail(user?.email || '');
        setIsEditing(false);
    };

    const getInitials = (name?: string, email?: string) => {
        if (name) {
            return name.split(' ').map(part => part[0]).join('').toUpperCase().slice(0, 2);
        }
        if (email) {
            return email.slice(0, 2).toUpperCase();
        }
        return 'U';
    };

    const initials = getInitials(user.full_name, user.email);

    return (
        <ThemedCard variant="base">
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <ThemedText variant="h3" className="flex items-center gap-2 mb-2">
                            <User className="h-5 w-5 text-blue-600" />
                            User Profile
                        </ThemedText>
                        <ThemedText variant="bodySecondary">
                            Manage your personal information and preferences
                        </ThemedText>
                    </div>
                    {!isEditing && (
                        <ThemedButton
                            variant="ghost"
                            className="text-sm px-3 py-1"
                            onClick={() => setIsEditing(true)}
                        >
                            <Edit3 className="h-4 w-4 mr-2" />
                            Edit
                        </ThemedButton>
                    )}
                </div>

                <div className={theme.spacing.section}>
                    {/* Avatar Section */}
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold shadow-lg">
                                {initials}
                            </div>
                            <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>

                        <div className="flex-1">
                            <ThemedText variant="h4">
                                {user.full_name || 'User'}
                            </ThemedText>
                            <ThemedText variant="bodySecondary">
                                Member since {new Date().toLocaleDateString('en-US', {
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </ThemedText>
                        </div>
                    </div>

                    {/* Profile Information */}
                    <div className={theme.spacing.stack}>
                        {/* Name Field */}
                        {isEditing ? (
                            <ThemedInput
                                type="text"
                                label="Full Name"
                                value={editedName}
                                onChange={(e) => setEditedName(e.target.value)}
                                placeholder="Enter your full name"
                            />
                        ) : (
                            <div>
                                <ThemedText variant="bodySecondary" className="mb-2 flex items-center">
                                    <User className="inline h-4 w-4 mr-2" />
                                    Full Name
                                </ThemedText>
                                <div className={cn(
                                    "px-3 py-2 rounded-md",
                                    theme.colors.bgSecondary,
                                    theme.colors.textPrimary
                                )}>
                                    {user.full_name || 'Not set'}
                                </div>
                            </div>
                        )}

                        {/* Email Field */}
                        {isEditing ? (
                            <ThemedInput
                                type="email"
                                label="Email Address"
                                value={editedEmail}
                                onChange={(e) => setEditedEmail(e.target.value)}
                                placeholder="Enter your email"
                            />
                        ) : (
                            <div>
                                <ThemedText variant="bodySecondary" className="mb-2 flex items-center">
                                    <Mail className="inline h-4 w-4 mr-2" />
                                    Email Address
                                </ThemedText>
                                <div className={cn(
                                    "px-3 py-2 rounded-md",
                                    theme.colors.bgSecondary,
                                    theme.colors.textPrimary
                                )}>
                                    {user.email}
                                </div>
                            </div>
                        )}

                        {/* User ID (Read-only) */}
                        <div>
                            <ThemedText variant="bodySecondary" className="mb-2 flex items-center">
                                <Calendar className="inline h-4 w-4 mr-2" />
                                User ID
                            </ThemedText>
                            <div className={cn(
                                "px-3 py-2 rounded-md text-sm font-mono",
                                theme.colors.bgSecondary,
                                theme.colors.textMuted
                            )}>
                                {user.id}
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                        <div className="flex space-x-3 pt-4">
                            <ThemedButton onClick={handleSave} variant="primary" className="flex-1">
                                <Save className="h-4 w-4 mr-2" />
                                Save Changes
                            </ThemedButton>
                            <ThemedButton variant="ghost" onClick={handleCancel} className="flex-1">
                                <X className="h-4 w-4 mr-2" />
                                Cancel
                            </ThemedButton>
                        </div>
                    )}
                </div>
            </div>
        </ThemedCard>
    );
}