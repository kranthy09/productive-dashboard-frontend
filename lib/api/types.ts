// lib/api/types.ts
// Define what data looks like - like blueprints for pipes
export interface Note {
    id: string
    title: string
    content: string
    content_preview?: string
    word_count: number
    has_ai_summary: boolean
    ai_summary?: string
    ai_enhanced_content?: string
    tags: string[]
    created_at: string
    updated_at: string
}


export interface NotesData {
    notes: Note[]
    total: number
    page: number
    per_page: number
}

export interface ActivityData {
    id: string
    type: string
    source: string
    timestamp: string
    normalized: {
        title: string
        description: string
        repository?: string
        language?: string
    }
}

export interface ActivitiesData {
    activities: ActivityData[]
    total: number
    page: number
    per_page: number
}

export interface DashboardData {
    summary: {
        total_activities: number
        this_week_commits: number
        total_notes: number
        notes_this_week: number
    }
    recent_notes: Note[]
}

export interface CreateNoteInput {
    title: string
    content: string
    tags?: string[]
}

export interface AIOperationResponse {
    task_id: string;
    status: string;
    message: string;
}

export interface NoteAIStatus {
    note_id: string;
    has_summary: boolean;
    has_enhanced_content: boolean;
    last_ai_processed: string | null;
    summary_word_count: number;
    enhanced_word_count: number;
}


export interface GitHubUser {
    id: number
    login: string
    name: string
    email: string
    avatar_url: string
    bio?: string
    public_repos: number
    followers: number
    following: number
    created_at: string
    html_url: string
}

export interface GitHubIntegration {
    id: string
    user_id: string
    source: 'github'
    config: {
        access_token: string
        username: string
        user_id: number
    }
    last_sync?: string
    is_active: boolean
    github_user?: GitHubUser
}

export interface GitHubConnectionResponse {
    auth_url: string
    state: string
}

export interface GitHubRepository {
    id: number
    name: string
    full_name: string
    description?: string
    language?: string
    stargazers_count: number
    forks_count: number
    updated_at: string
    html_url: string
    private: boolean
}

export interface GitHubStats {
    total_repos: number
    total_commits_this_week: number
    total_commits_this_month: number
    languages: Array<{
        name: string
        count: number
        percentage: number
    }>
    most_active_repo: string
}
