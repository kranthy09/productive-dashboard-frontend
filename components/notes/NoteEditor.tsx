'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Save, Sparkles, FileText, ArrowLeft, Check, AlertCircle,
    Bold, Italic, List, Code, Quote, Hash, Clock, TrendingUp,
    Eye, Edit3, Loader2, X
} from 'lucide-react'
import { notesService } from '@/lib/api/services/notes.service'
import { Note } from '@/lib/api/types'

interface NoteEditorProps {
    noteId?: string  // If provided, we're editing. If not, creating new.
}

export function NoteEditor({ noteId }: NoteEditorProps) {
    const router = useRouter()

    // Form state - the actual data
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [tags, setTags] = useState<string[]>([])

    // UI state - how things look and behave
    const [isPreview, setIsPreview] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [isLoading, setIsLoading] = useState(!!noteId) // Load if editing
    const [aiProcessing, setAiProcessing] = useState<'summarize' | 'enhance' | null>(null)
    const [saveStatus, setSaveStatus] = useState<'saved' | 'error' | null>(null)
    const [error, setError] = useState<string | null>(null)

    // Note data (when editing existing note)
    const [note, setNote] = useState<Note | null>(null)

    // Load existing note if editing
    useEffect(() => {
        if (noteId) {
            loadNote()
        }
    }, [noteId])

    // Auto-save functionality (only for existing notes)
    useEffect(() => {
        const timer = setTimeout(() => {
            if (title && content && noteId && !isSaving) {
                handleAutoSave()
            }
        }, 3000) // Auto-save after 3 seconds of inactivity

        return () => clearTimeout(timer)
    }, [title, content, tags])

    const loadNote = async () => {
        if (!noteId) return

        try {
            setIsLoading(true)
            setError(null)
            const data = await notesService.get(noteId)
            setNote(data)
            setTitle(data.title)
            setContent(data.content)
            setTags(data.tags || [])
        } catch (err) {
            setError('Failed to load note. Please try again.')
            console.error(err)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSave = async () => {
        // Validation
        if (!title.trim()) {
            setError('Please add a title to your note')
            return
        }

        if (!content.trim()) {
            setError('Please add some content to your note')
            return
        }

        setIsSaving(true)
        setError(null)
        setSaveStatus(null)

        try {
            let savedNote: Note

            if (noteId) {
                // Update existing note
                savedNote = await notesService.update(noteId, {
                    title: title.trim(),
                    content: content.trim(),
                    tags
                })
            } else {
                // Create new note
                savedNote = await notesService.create({
                    title: title.trim(),
                    content: content.trim(),
                    tags
                })
            }

            setNote(savedNote)
            setSaveStatus('saved')

            // If creating new, redirect to edit page
            if (!noteId) {
                setTimeout(() => {
                    router.push(`/notes/${savedNote.id}`)
                }, 500)
            }

            // Clear save status after 3 seconds
            setTimeout(() => setSaveStatus(null), 3000)

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save note')
            setSaveStatus('error')
            console.error(err)
        } finally {
            setIsSaving(false)
        }
    }

    const handleAutoSave = async () => {
        if (!noteId || isSaving) return

        try {
            await notesService.update(noteId, {
                title: title.trim(),
                content: content.trim(),
                tags
            })
            setSaveStatus('saved')
            setTimeout(() => setSaveStatus(null), 3000)
        } catch (err) {
            // Silent fail for auto-save
            console.error('Auto-save failed:', err)
        }
    }

    const handleAIAction = async (action: 'summarize' | 'enhance') => {
        if (!note?.id) {
            setError('Please save the note first before using AI features')
            return
        }

        setAiProcessing(action)
        setError(null)

        try {
            if (action === 'summarize') {
                await notesService.summarize(note.id)
            } else {
                await notesService.enhance(note.id)
            }

            // Show processing message
            setError(null)

            // Wait then reload to see results
            setTimeout(() => {
                loadNote()
                setAiProcessing(null)
                setError(null)
            }, 5000) // Give AI 5 seconds to process

        } catch (err) {
            setError(`Failed to ${action} note. Please try again.`)
            setAiProcessing(null)
        }
    }

    const handleAddTag = (newTag: string) => {
        const tag = newTag.trim().toLowerCase()
        if (tag && !tags.includes(tag) && tags.length < 10) {
            setTags([...tags, tag])
        }
    }

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove))
    }

    // Calculate metrics
    const wordCount = content.trim().split(/\s+/).filter(word => word.length > 0).length
    const readingTime = Math.ceil(wordCount / 200) // Average reading speed

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-2xl shadow-xl p-8 text-center"
                >
                    <Loader2 className="h-8 w-8 mx-auto mb-4 text-purple-600 animate-spin" />
                    <p className="text-black">Loading your note...</p>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-purple-900">
            {/* Animated background shapes */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
            </div>

            <div className="relative max-w-6xl mx-auto p-6">
                {/* Header Bar */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-6"
                >
                    <button
                        onClick={() => router.push('/dashboard')}
                        className="flex items-center gap-2 px-4 py-2 text-black hover:text-white dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        <span>Back to Dashboard</span>
                    </button>

                    <div className="flex items-center gap-4">
                        {/* Status indicators */}
                        <AnimatePresence>
                            {saveStatus === 'saved' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="flex items-center gap-2 text-green-600"
                                >
                                    <Check className="h-4 w-4" />
                                    <span className="text-sm">Saved</span>
                                </motion.div>
                            )}
                            {saveStatus === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="flex items-center gap-2 text-red-600"
                                >
                                    <AlertCircle className="h-4 w-4" />
                                    <span className="text-sm">Error saving</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* View toggle */}
                        <div className="flex items-center bg-white dark:bg-gray-800 rounded-lg shadow-md">
                            <button
                                onClick={() => setIsPreview(false)}
                                className={`px-4 py-2 rounded-l-lg transition-all duration-200 ${!isPreview
                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                                    : 'text-black hover:bg-gray-100'
                                    }`}
                            >
                                <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => setIsPreview(true)}
                                className={`px-4 py-2 rounded-r-lg transition-all duration-200 ${isPreview
                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                                    : 'text-black hover:bg-gray-100'
                                    }`}
                            >
                                <Eye className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Main Editor Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
                >
                    {/* Title Input */}
                    <div className="border-b border-gray-200 dark:border-gray-700 p-6">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Give your note a title..."
                            className="w-full text-3xl font-bold bg-transparent outline-none placeholder:text-gray-400 text-white dark:text-gray-100"
                            disabled={isPreview}
                        />
                    </div>

                    {/* Stats Bar */}
                    <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-3 flex items-center justify-between bg-gray-50 dark:bg-gray-900/50">
                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                <span>{wordCount} words</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>{readingTime} min read</span>
                            </div>
                        </div>

                        {noteId && (
                            <div className="text-xs text-gray-500">
                                Auto-save enabled
                            </div>
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="p-6 min-h-[400px]">
                        {isPreview ? (
                            <div className="prose prose-lg max-w-none dark:prose-invert">
                                <h1>{title}</h1>
                                <div className="whitespace-pre-wrap">{content}</div>
                            </div>
                        ) : (
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Start writing your thoughts..."
                                className="w-full min-h-[400px] bg-transparent outline-none resize-none text-gray-800 dark:text-gray-200 leading-relaxed text-lg placeholder:text-gray-400"
                            />
                        )}
                    </div>

                    {/* Tags Section */}
                    <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900/50">
                        <div className="flex items-center gap-2 mb-3">
                            <Hash className="h-4 w-4 text-gray-500" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tags</span>
                            <span className="text-xs text-gray-500">({tags.length}/10)</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.map((tag, index) => (
                                <motion.span
                                    key={tag}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 text-sm"
                                >
                                    {tag}
                                    <button
                                        onClick={() => handleRemoveTag(tag)}
                                        className="hover:text-purple-900 dark:hover:text-purple-100"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </motion.span>
                            ))}
                        </div>

                        {!isPreview && tags.length < 10 && (
                            <input
                                type="text"
                                placeholder="Add a tag and press Enter..."
                                className="w-full px-3 py-2 bg-white dark:bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault()
                                        handleAddTag(e.currentTarget.value)
                                        e.currentTarget.value = ''
                                    }
                                }}
                            />
                        )}
                    </div>

                    {/* Error Display */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="px-6 pb-4"
                            >
                                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                                    {error}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Action Bar */}
                    <div className="border-t border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between bg-gray-50 dark:bg-gray-900">
                        <div className="flex gap-2">
                            {note?.id && (
                                <>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleAIAction('summarize')}
                                        disabled={aiProcessing !== null}
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {aiProcessing === 'summarize' ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                <span>Summarizing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <FileText className="h-4 w-4" />
                                                <span>Summarize</span>
                                            </>
                                        )}
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleAIAction('enhance')}
                                        disabled={aiProcessing !== null}
                                        className="flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {aiProcessing === 'enhance' ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                <span>Enhancing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="h-4 w-4" />
                                                <span>Enhance</span>
                                            </>
                                        )}
                                    </motion.button>
                                </>
                            )}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="h-4 w-4" />
                                    <span>{noteId ? 'Save Changes' : 'Save Note'}</span>
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.div>

                {/* AI Results Display */}
                {note?.ai_summary || note?.ai_enhanced_content ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                        {/* AI Summary Card */}
                        {note.ai_summary && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 backdrop-blur border border-blue-200 dark:border-blue-800"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="p-2 bg-blue-600/10 rounded-lg">
                                        <Sparkles className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <h3 className="font-semibold text-white dark:text-gray-100">AI Summary</h3>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {note.ai_summary}
                                </p>
                            </motion.div>
                        )}

                        {/* Enhanced Content Card */}
                        {note.ai_enhanced_content && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 backdrop-blur border border-green-200 dark:border-green-800"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="p-2 bg-green-600/10 rounded-lg">
                                        <FileText className="h-5 w-5 text-green-600" />
                                    </div>
                                    <h3 className="font-semibold text-white dark:text-gray-100">Enhanced Version</h3>
                                </div>
                                <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                    {note.ai_enhanced_content}
                                </div>
                            </motion.div>
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    )
}