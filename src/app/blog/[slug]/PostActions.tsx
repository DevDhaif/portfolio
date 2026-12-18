'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { incrementViews, toggleLike } from '@/app/admin/blog/actions';
import { hasLikedPost, hasViewedPost, markPostAsViewed } from '@/utils/cookies';
import { useAnalytics } from '@/hooks/useAnalytics';
import { cn } from '@/lib/utils';

interface PostActionsProps {
    postId: string;
    slug: string;
    title: string;
    tags: string[];
    initialLikes: number;
    isAr: boolean;
}

/** Client island for the parts of a post that need the browser: views, likes, analytics. */
export function PostActions({ postId, slug, title, tags, initialLikes, isAr }: PostActionsProps) {
    const { trackBlogPost, trackBlogInteraction } = useAnalytics();
    const [likes, setLikes] = useState(initialLikes);
    const [hasLiked, setHasLiked] = useState(false);
    const [isLiking, setIsLiking] = useState(false);

    useEffect(() => {
        setHasLiked(hasLikedPost(postId));
        if (!hasViewedPost(postId)) {
            incrementViews(postId)
                .then((viewed) => viewed && markPostAsViewed(postId))
                .catch((error) => console.error('View count error:', error));
        }
    }, [postId]);

    useEffect(() => {
        trackBlogPost({ title, slug, tags });
    }, [title, slug, tags, trackBlogPost]);

    const handleLike = async () => {
        if (isLiking || hasLiked) return;
        setIsLiking(true);
        try {
            const result = await toggleLike(postId);
            if (result.error) {
                console.error('Like error:', result.error);
                return;
            }
            if (result.success) {
                setLikes(result.likes ?? likes + 1);
                setHasLiked(true);
                trackBlogInteraction('like', slug);
            }
        } catch (error) {
            console.error('Like error:', error);
        } finally {
            setIsLiking(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleLike}
            disabled={isLiking || hasLiked}
            aria-pressed={hasLiked}
            className={cn(hasLiked ? 'btn-ink' : 'btn-paper', 'disabled:opacity-100')}
        >
            <Heart className={cn('h-4 w-4', hasLiked && 'fill-current')} aria-hidden />
            {hasLiked ? (isAr ? 'شكرًا!' : 'Thanks!') : isAr ? 'أعجبني' : 'I liked this'}
            <span className="font-normal opacity-70">{likes}</span>
        </button>
    );
}
