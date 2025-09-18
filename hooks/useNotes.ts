import { useState, useEffect } from 'react'
import { notesService } from '@/lib/api/services/notes.service'
import { Note, NotesData } from '@/lib/api/types'

export function useNotes() {
    const [notesList, setNoteslist] = useState<Note[]>([])
    const [note_obj, setNote] = useState<Note>()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Fetch notes when component mounts
    useEffect(() => {
        fetchNotes()
    }, [])

    const fetchNotes = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await notesService.list()
            const { notes } = data
            setNoteslist(notes)
            console.log("datanotes: ", notes)

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch notes')
        } finally {
            setLoading(false)
        }
    }

    const createNote = async (input: { title: string; content: string }) => {
        try {
            const newNote = await notesService.create(input)
            setNoteslist(prev => {
                if (Array.isArray(prev)) {
                    return [newNote, ...prev];
                }
                return [newNote];
            }); // Add to beginning
            return newNote
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create note')
            throw err
        }
    }

    const getNote = async (id: string) => {
        try {
            const note = await notesService.get(id)
            setNote(note)
            return note
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to get note')
            throw err
        }
    }

    const updateNote = async (id: string, updates: Partial<Note>) => {
        try {
            const updatedNote = await notesService.update(id, updates)
            setNoteslist(prev => prev.map(note =>
                note.id === id ? updatedNote : note
            ))
            return updatedNote
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update note')
            throw err
        }
    }

    const deleteNote = async (id: string) => {
        try {
            await notesService.delete(id)
            setNoteslist(prev => prev.filter(note => note.id !== id))
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete note')
            throw err
        }
    }

    return {
        notesList,
        note_obj,
        loading,
        error,
        refetch: fetchNotes,
        createNote,
        getNote,
        updateNote,
        deleteNote
    }
}