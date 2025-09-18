'use client';

import { useNotes } from '@/hooks/useNotes';
import { useDesign } from '@/hooks/UseDesign';
import { NoteCard } from '@/components/notes/NoteCard';
import { ThemedPage } from '@/components/ui/themed-page';
import { ThemedButton } from '@/components/ui/themed-button';
import { LoadingPage } from '@/components/ui/loading-page';
import { ErrorPage } from '@/components/ui/error-page';
import { EmptyState } from '@/components/ui/empty-state';
import { FileText, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NotesPage() {
    const { notesList, loading, error, refetch } = useNotes();
    const { theme } = useDesign();
    console.log('notes:', notesList, 'type:', typeof notesList, 'isArray:', Array.isArray(notesList))

    if (loading) {
        return <LoadingPage message="Loading your notes..." />;
    }

    if (error) {
        return <ErrorPage message={error} onRetry={refetch} />;
    }

    return (
        <ThemedPage
            title="My Notes"
            subtitle={`${notesList.length} notes in your collection`}
            actions={
                <Link href="/notes/new">
                    <ThemedButton variant="accent" className='flex'>
                        <Plus className="mt-1 mr-3 h-4 w-4" />
                        New Note
                    </ThemedButton>
                </Link>
            }
        >
            <div className={theme.spacing.section}>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {notesList.length === 0 ? (
                        <EmptyState
                            icon={<FileText className="h-6 w-6 text-gray-400" />}
                            title="No notes yet"
                            description="Create your first note to get started!"
                            actionLabel="Create Note"
                            onAction={() => window.location.href = '/notes/new'}
                        />
                    ) : (
                        <div className={theme.grid(true, true, true)}>
                            {notesList.map((note, index) => (
                                <Link key={note.id} href={`/notes/${note.id}`}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + index * 0.05 }}
                                    >
                                        <NoteCard note={note} />
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </ThemedPage>
    );
}