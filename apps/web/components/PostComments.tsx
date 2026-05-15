"use client"
import { useState } from 'react'
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  TextField,
  Button,
  Avatar,
  Divider,
  Chip,
  Rating,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import ReplyIcon from '@mui/icons-material/Reply'

interface Comment {
  id: string
  author: string
  rating?: number
  content: string
  timestamp: string
  likes: number
  userLiked?: boolean
  replies?: Comment[]
}

interface ReviewFormProps {
  onSubmit: (data: ReviewData) => Promise<void>
  loading?: boolean
}

export interface ReviewData {
  content: string
  rating: number
}

export function ReviewForm({ onSubmit, loading = false }: ReviewFormProps) {
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(3)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!content.trim()) {
      setError('Please enter a comment')
      return
    }

    try {
      await onSubmit({ content, rating })
      setContent('')
      setRating(3)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to post review')
    }
  }

  return (
    <Card sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Leave a Review
      </Typography>

      <form onSubmit={handleSubmit}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Rating */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ fontWeight: 'bold', color: '#666', display: 'block', mb: 1 }}>
            RATE THIS ISSUE
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Rating
              value={rating}
              onChange={(_, value) => setRating(value || 3)}
              size="large"
              disabled={loading}
              sx={{
                '& .MuiRating-iconFilled': {
                  color: '#ff4081',
                },
              }}
            />
            <Typography variant="caption" sx={{ color: '#666' }}>
              {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating - 1]}
            </Typography>
          </Box>
        </Box>

        {/* Comment Input */}
        <TextField
          fullWidth
          placeholder="Share your thoughts about this issue..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={loading}
          multiline
          rows={4}
          sx={{ mb: 2 }}
        />

        <Button
          fullWidth
          variant="contained"
          type="submit"
          disabled={loading || !content.trim()}
          sx={{
            backgroundColor: '#ff4081',
            '&:hover': { backgroundColor: '#f50057' },
            textTransform: 'none',
            fontWeight: 'bold',
          }}
          startIcon={loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : undefined}
        >
          {loading ? 'Posting...' : 'Post Review'}
        </Button>
      </form>
    </Card>
  )
}

interface CommentItemProps {
  comment: Comment
  onLike?: (commentId: string) => void
  onDelete?: (commentId: string) => void
  onReply?: (commentId: string) => void
  canDelete?: boolean
}

export function CommentItem({ comment, onLike, onDelete, onReply, canDelete = false }: CommentItemProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Box sx={{ mb: 2 }}>
      <Card sx={{ p: 2 }}>
        {/* Comment Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              backgroundColor: '#ff4081',
              color: 'white',
              fontWeight: 'bold',
            }}
          >
            {comment.author.charAt(0).toUpperCase()}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {comment.author}
              </Typography>
              {canDelete && (
                <IconButton
                  size="small"
                  onClick={() => onDelete?.(comment.id)}
                  sx={{ color: '#999' }}
                >
                  <DeleteIcon sx={{ fontSize: '1rem' }} />
                </IconButton>
              )}
            </Box>

            {/* Rating and Time */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              {comment.rating && (
                <>
                  <Rating value={comment.rating} readOnly size="small" sx={{ color: '#ff4081' }} />
                  <Typography variant="caption" sx={{ color: '#999' }}>
                    {comment.rating} stars
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999' }}>
                    •
                  </Typography>
                </>
              )}
              <Typography variant="caption" sx={{ color: '#999' }}>
                {comment.timestamp}
              </Typography>
            </Box>

            {/* Comment Content */}
            <Typography variant="body2" sx={{ color: '#333', mb: 1.5 }}>
              {comment.content}
            </Typography>

            {/* Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                size="small"
                startIcon={<ThumbUpIcon sx={{ fontSize: '0.9rem' }} />}
                onClick={() => onLike?.(comment.id)}
                sx={{
                  color: comment.userLiked ? '#ff4081' : '#999',
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  p: 0,
                }}
              >
                {comment.likes}
              </Button>
              {onReply && (
                <Button
                  size="small"
                  startIcon={<ReplyIcon sx={{ fontSize: '0.9rem' }} />}
                  onClick={() => setExpanded(!expanded)}
                  sx={{
                    color: '#999',
                    textTransform: 'none',
                    fontSize: '0.8rem',
                    p: 0,
                  }}
                >
                  Reply
                </Button>
              )}
            </Box>
          </Box>
        </Box>

        {/* Nested Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <Box sx={{ ml: 6, mt: 2, pt: 2, borderLeft: '2px solid #f0f0f0' }}>
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} onLike={onLike} />
            ))}
          </Box>
        )}
      </Card>
    </Box>
  )
}

interface CommentsListProps {
  comments: Comment[]
  onLike?: (commentId: string) => void
  onDelete?: (commentId: string) => void
  onReply?: (commentId: string) => void
  userId?: string
  loading?: boolean
}

export function CommentsList({
  comments,
  onLike,
  onDelete,
  onReply,
  userId,
  loading = false,
}: CommentsListProps) {
  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (!comments || comments.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body2" sx={{ color: '#999' }}>
          No reviews yet. Be the first to share your thoughts!
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onLike={onLike}
          onDelete={onDelete}
          onReply={onReply}
          canDelete={userId === comment.id || userId === 'admin'}
        />
      ))}
    </Box>
  )
}

interface RatingStatsProps {
  averageRating: number
  totalReviews: number
  ratingDistribution?: Record<number, number>
}

export function RatingStats({ averageRating, totalReviews, ratingDistribution }: RatingStatsProps) {
  return (
    <Card sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Community Reviews
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
        {/* Average Rating */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#ff4081', mb: 1 }}>
            {averageRating.toFixed(1)}
          </Typography>
          <Rating value={averageRating} readOnly sx={{ color: '#ff4081' }} />
          <Typography variant="caption" sx={{ color: '#666', display: 'block', mt: 0.5 }}>
            {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
          </Typography>
        </Box>

        <Divider orientation="vertical" flexItem />

        {/* Rating Distribution */}
        {ratingDistribution && (
          <Box sx={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map((rating) => (
              <Box key={rating} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Typography variant="caption" sx={{ width: 20 }}>
                  {rating}★
                </Typography>
                <Box
                  sx={{
                    flex: 1,
                    height: 6,
                    backgroundColor: '#f0f0f0',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      backgroundColor: '#ff4081',
                      width: `${((ratingDistribution[rating] || 0) / totalReviews) * 100}%`,
                    }}
                  />
                </Box>
                <Typography variant="caption" sx={{ width: 20, textAlign: 'right', color: '#999' }}>
                  {ratingDistribution[rating] || 0}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Card>
  )
}
