"use client"
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Box,
  Container,
  Alert,
  Typography,
  Snackbar,
} from '@mui/material'
import {
  CreatePostForm,
  PostCard,
  type PostFormData,
} from '@/components/PostCreation'
import { createPost, uploadFile, fetchPosts } from '@/lib/apiClient'
import { useAuth } from '@/lib/useAuth'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

export default function CreatePostPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [posts, setPosts] = useState<any[]>([])
  const [voted, setVoted] = useState<Set<string>>(new Set())
  const [success, setSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/verify')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((err) => {
        console.error('Failed to fetch posts:', err)
      })
  }, [])

  const handleCreatePost = async (formData: PostFormData) => {
    setLoading(true)
    try {
      let mediaUrls: string[] = []

      // Upload images if any
      if (formData.media && formData.media.length > 0) {
        const uploadPromises = formData.media.map((file) => uploadFile(file))
        const uploadResults = await Promise.all(uploadPromises)
        mediaUrls = uploadResults.map((result) => result.url)
      }

      // Create post
      const postPayload = {
        title: formData.title,
        description: formData.description,
        ward_number: formData.ward_number,
        media: mediaUrls,
        category: formData.category,
      }

      await createPost(postPayload)

      // Refresh posts
      const updated = await fetchPosts()
      setPosts(updated)

      setSuccessMessage('Issue reported successfully! Community members can now vote on it.')
      setSuccess(true)
    } catch (error) {
      console.error('Failed to create post:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (postId: string) => {
    const newVoted = new Set(voted)
    if (newVoted.has(postId)) {
      newVoted.delete(postId)
    } else {
      newVoted.add(postId)
    }
    setVoted(newVoted)

    try {
      // API call for voting would go here
      console.log('Voted on post:', postId)
    } catch (error) {
      console.error('Failed to vote:', error)
    }
  }

  const handleDeletePost = async (postId: string) => {
    try {
      // API call for deletion would go here
      setPosts(posts.filter((p) => (p._id || p.id) !== postId))
    } catch (error) {
      console.error('Failed to delete post:', error)
    }
  }

  if (authLoading) {
    return (
      <Box sx={{ pb: 12, textAlign: 'center', pt: 4 }}>
        <Typography>Loading...</Typography>
      </Box>
    )
  }

  if (!user) {
    return null // Will redirect via useEffect
  }

  return (
    <Box sx={{ pb: 12, bgcolor: '#fff8f7', minHeight: '100vh', pt: 2 }}>
      <Container maxWidth="sm">
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615', mb: 1 }}>
            Report an Issue
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
            Help your voice matter! Report local issues in Ward {user.ward_number} to get community support.
          </Typography>
        </Box>

        {/* Create Post Form */}
        <Box sx={{ mb: 4 }}>
          <CreatePostForm
            onSubmit={handleCreatePost}
            loading={loading}
            wardNumber={user.ward_number || 12}
          />
        </Box>

        {/* Recent Posts Section */}
        {posts && posts.length > 0 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615', mb: 2 }}>
              Recent Issues in Your Ward
            </Typography>

            {posts.map((post) => (
              <PostCard
                key={post._id || post.id}
                post={post}
                onVote={handleVote}
                voted={voted.has(post._id || post.id)}
                onDelete={user.role === 'observer' ? handleDeletePost : undefined}
              />
            ))}
          </Box>
        )}

        {!posts || posts.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body2" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
              No issues reported yet. Be the first to report one!
            </Typography>
          </Box>
        )}
      </Container>

      {/* Success Notification */}
      <Snackbar
        open={success}
        autoHideDuration={6000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Box
          sx={{
            backgroundColor: '#005f90',
            color: 'white',
            p: 2,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}
        >
          <CheckCircleIcon />
          <Typography variant="body2">{successMessage}</Typography>
        </Box>
      </Snackbar>
    </Box>
  )
}
