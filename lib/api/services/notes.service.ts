// lib/api/services/notes.service.ts
import { apiClient } from '../client'
import { Note, NotesData, CreateNoteInput, AIOperationResponse, NoteAIStatus } from '../types'

export const notesService = {
    // Get all notes
    async list(): Promise<NotesData> {
        return apiClient.get<NotesData>('/notes/')
    },

    // Get single note
    async get(id: string): Promise<Note> {
        return apiClient.get<Note>(`/notes/${id}`)
    },

    // Create new note
    async create(data: CreateNoteInput): Promise<Note> {
        return apiClient.post<Note>('/notes', data)
    },

    // Update existing note
    async update(id: string, data: Partial<CreateNoteInput>): Promise<Note> {
        return apiClient.put<Note>(`/notes/${id}`, data)
    },

    // Delete note
    async delete(id: string): Promise<void> {
        return apiClient.delete<void>(`/notes/${id}`)
    },

    // AI operations
    async summarize(id: string): Promise<AIOperationResponse> {
        return apiClient.post<AIOperationResponse>(`/notes/${id}/summarize`)
    },

    async enhance(id: string): Promise<AIOperationResponse> {
        return apiClient.post<AIOperationResponse>(`/notes/${id}/enhance`)
    },

}