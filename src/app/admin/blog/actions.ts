'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { POSTS_CACHE_TAG } from '@/lib/blog/post';
import { cookies } from 'next/headers';

const generateSlug = (title: string) => {
  const baseSlug = title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '')
    .substring(0, 30);

  const timestamp = Date.now().toString().slice(-6);

  return `post-${timestamp}-${baseSlug}`;
};
export async function createPost(formData: FormData) {
  try {
    const supabase = await createClient();

    const contentEn = JSON.parse(formData.get('content_en') as string);
    const contentAr = JSON.parse(formData.get('content_ar') as string);
    const tags = JSON.parse(formData.get('tags') as string);
    const published = formData.get('status') === 'published';

    const titleEn = formData.get('title_en') as string;
    const titleAr = formData.get('title_ar') as string;
    const descriptionEn = formData.get('description_en') as string;
    const descriptionAr = formData.get('description_ar') as string;

    const { error: insertError } = await supabase
      .from('posts')
      .insert([
        {
          title_en: titleEn,
          title_ar: titleAr,
          description_en: descriptionEn,
          description_ar: descriptionAr,
          content_en: contentEn,
          content_ar: contentAr,
          cover_image: formData.get('coverImage'),
          tags,
          slug: generateSlug(titleEn || ''),
          published,
        },
      ])
      .select()
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      return { error: 'Failed to create post', details: insertError };
    }

    revalidatePath('/blog');
    revalidatePath('/server-sitemap.xml');
    revalidateTag(POSTS_CACHE_TAG);
    // Instead of redirect, return success
    return { success: true };
  } catch (error) {
    console.error('Error in createPost:', error);
    return { error: 'Failed to create post', details: error };
  }
}

export async function updatePost(postId: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const contentEn = JSON.parse(formData.get('content_en') as string);
    const contentAr = JSON.parse(formData.get('content_ar') as string);
    const tags = JSON.parse(formData.get('tags') as string);
    const published = formData.get('status') === 'published';

    const titleEn = formData.get('title_en') as string;
    const titleAr = formData.get('title_ar') as string;
    const descriptionEn = formData.get('description_en') as string;
    const descriptionAr = formData.get('description_ar') as string;

    const updateData: any = {
      title_en: titleEn,
      title_ar: titleAr,
      description_en: descriptionEn,
      description_ar: descriptionAr,
      content_en: contentEn,
      content_ar: contentAr,
      tags,
      published,
      updated_at: new Date().toISOString(),
    };

    const coverImage = formData.get('coverImage') as string;
    if (coverImage) {
      updateData.cover_image = coverImage;
    }

    const { error: updateError } = await supabase
      .from('posts')
      .update(updateData)
      .eq('id', postId);

    if (updateError) {
      console.error('Update error:', updateError);
      return { error: 'Failed to update post', details: updateError };
    }

    revalidatePath('/blog');
    revalidatePath('/server-sitemap.xml');
    revalidateTag(POSTS_CACHE_TAG);
    revalidatePath('/admin/blog');
    return { success: true };
  } catch (error) {
    console.error('Error in updatePost:', error);
    return { error: 'Failed to update post', details: error };
  }
}

const BLOG_BUCKET_PREFIX = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/blog-content/`;

/** Returns the bucket path for a file in blog-content, or null for anything else. */
function blogStoragePath(src: unknown): string | null {
  if (typeof src !== 'string' || !src) return null;
  if (src.startsWith(BLOG_BUCKET_PREFIX)) {
    try {
      return decodeURIComponent(src.slice(BLOG_BUCKET_PREFIX.length).split('?')[0]);
    } catch {
      return null;
    }
  }
  // Legacy rows store the bare path; skip external, data, and blob URLs.
  return /^[a-z][a-z0-9+.-]*:/i.test(src) ? null : src;
}

function parseJson(raw: unknown): unknown {
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function collectImagePaths(node: unknown, paths: Set<string>): void {
  if (!node || typeof node !== 'object') return;
  const { type, attrs, content } = node as {
    type?: string;
    attrs?: { src?: unknown };
    content?: unknown[];
  };
  if (type === 'image') {
    const path = blogStoragePath(attrs?.src);
    if (path) paths.add(path);
  }
  if (Array.isArray(content)) content.forEach((child) => collectImagePaths(child, paths));
}

export async function deletePost(postId: string) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { error: 'You must be signed in to delete posts' };

    // Fetch the post
    const { data: post, error: fetchError } = await supabase
      .from('posts')
      .select('*')
      .eq('id', postId)
      .single();

    if (fetchError) throw fetchError;

    if (post) {
      const { data: deleted, error: deleteError } = await supabase
        .from('posts')
        .delete()
        .match({ id: postId })
        .select('id');

      if (deleteError) {
        console.error('Error deleting post:', deleteError);
        throw deleteError;
      }
      // Row-level security blocks a delete silently: no error, zero rows.
      if (!deleted?.length) return { error: 'Post was not deleted (permission denied)' };

      // Files go after the row, so a failed delete never leaves broken images.
      const paths = new Set<string>();
      const cover = blogStoragePath(post.cover_image);
      if (cover) paths.add(cover);
      for (const raw of [post.content, post.content_en, post.content_ar]) {
        collectImagePaths(parseJson(raw), paths);
      }

      if (paths.size > 0) {
        const { error: removeError } = await supabase.storage
          .from('blog-content')
          .remove([...paths]);
        if (removeError) console.error('Error deleting post images:', removeError);
      }
    }
    // No revalidation here: it would re-render the list and unmount the row
    // while its dialog is still open. The client calls refreshBlogAfterDelete.
    return { success: true as const };
  } catch (error) {
    console.error('Delete operation error:', error);
    return { error: 'Failed to delete post' };
  }
}

export async function refreshBlogAfterDelete() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  revalidatePath('/admin/blog');
  revalidatePath('/blog');
  revalidatePath('/server-sitemap.xml');
  revalidateTag(POSTS_CACHE_TAG);
}

export async function incrementViews(postId: string) {
  const cookieStore = await cookies();
  const viewedPosts = cookieStore.get('viewed_posts')?.value || '';

  if (!viewedPosts.includes(postId)) {
    const supabase = await createClient();

    const { error } = await supabase.rpc('increment_views', {
      post_id: postId,
    });
    if (error) console.error('Error incrementing views:', error);

    const newViewedPosts = viewedPosts ? `${viewedPosts},${postId}` : postId;
    cookieStore.set('viewed_posts', newViewedPosts, {
      maxAge: 60 * 60,
    });

    return true;
  }
  return false;
}

export async function toggleLike(postId: string) {
  try {
    const cookieStore = await cookies();
    const likedPosts = cookieStore.get('liked_posts')?.value || '';

    if (!likedPosts.includes(postId)) {
      const supabase = await createClient();

      const { error: rpcError } = await supabase.rpc('increment_likes', {
        post_id: postId,
      });

      if (rpcError) {
        console.error('RPC Error:', rpcError);
        return { error: rpcError.message };
      }

      const { data: post, error: fetchError } = await supabase
        .from('posts')
        .select('likes_count')
        .eq('id', postId)
        .single();

      if (fetchError) {
        console.error('Fetch Error:', fetchError);
        return { error: fetchError.message };
      }

      const newLikedPosts = likedPosts ? `${likedPosts},${postId}` : postId;
      cookieStore.set('liked_posts', newLikedPosts, {
        maxAge: 60 * 60 * 24 * 365,
      });

      return { success: true, likes: post.likes_count };
    }

    return { error: 'Already liked' };
  } catch (error) {
    console.error('Toggle Like Error:', error);
    return { error: 'Failed to toggle like' };
  }
}
