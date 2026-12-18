'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { refreshBlogAfterDelete } from '@/app/admin/blog/actions'
import { DeletePostButtonProps } from '@/types'

export function DeletePostButton({ postId, onDelete }: DeletePostButtonProps) {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const deleted = useRef(false)

    const handleDelete = async (event: React.MouseEvent) => {
        // Keep the dialog open until the delete finishes.
        event.preventDefault()
        setIsDeleting(true)
        setError(null)
        try {
            const result = await onDelete(postId)
            if ('error' in result) {
                setError(result.error)
                return
            }
            deleted.current = true
            setIsOpen(false)
        } catch (err) {
            console.error('Error deleting post:', err)
            setError('Failed to delete post')
        } finally {
            setIsDeleting(false)
        }
    }

    // Runs after the close animation, once Radix has restored the page.
    // Refreshing earlier unmounts this row mid-close and leaves
    // `pointer-events: none` on <body>, which freezes the page.
    const handleCloseAutoFocus = (event: Event) => {
        if (!deleted.current) return
        event.preventDefault()
        refreshBlogAfterDelete()
            .then(() => router.refresh())
            .catch((err) => console.error('Error refreshing after delete:', err))
    }

    return (
        <AlertDialog
            open={isOpen}
            onOpenChange={(open) => {
                if (isDeleting) return
                setIsOpen(open)
                if (open) setError(null)
            }}
        >
            <AlertDialogTrigger asChild>
                <button
                    className="text-red-500 hover:text-red-600 disabled:opacity-50"
                    disabled={isDeleting}
                >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
            </AlertDialogTrigger>
            <AlertDialogContent onCloseAutoFocus={handleCloseAutoFocus}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the post
                        and all its associated content.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error}. Try again.
                    </p>
                )}
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="bg-red-500 hover:bg-red-600"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
