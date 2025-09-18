// app/notes/[id]/page.tsx
import { NoteEditor } from '@/components/notes/NoteEditor'

interface PageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditNotePage(props: PageProps) {
    const params = await props.params;

    return <NoteEditor noteId={params.id} />
}