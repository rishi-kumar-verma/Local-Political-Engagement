"use client"
import { useState, useRef } from 'react'
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  Chip,
  Grid,
  IconButton,
  Paper,
  LinearProgress,
} from '@mui/material'
import ImageIcon from '@mui/icons-material/Image'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import CloseIcon from '@mui/icons-material/Close'

interface CreatePostFormProps {
  onSubmit: (data: PostFormData) => Promise<void>
  loading?: boolean
  wardNumber?: number
}

export interface PostFormData {
  title: string
  description: string
  ward_number: number
  media: File[]
  category?: string
}

export function CreatePostForm({ onSubmit, loading = false, wardNumber = 12 }: CreatePostFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ward_number: wardNumber,
    category: 'General',
  })
  const [mediaFiles, setMediaFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newFiles = Array.from(files)
      setMediaFiles([...mediaFiles, ...newFiles])

      // Create previews
      newFiles.forEach((file) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          if (event.target?.result) {
            setPreviews((prev) => [...prev, event.target.result as string])
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleRemoveImage = (index: number) => {
    const newFiles = mediaFiles.filter((_, i) => i !== index)
    const newPreviews = previews.filter((_, i) => i !== index)
    setMediaFiles(newFiles)
    setPreviews(newPreviews)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.title.trim()) {
      setError('Please enter a title')
      return
    }

    if (!formData.description.trim()) {
      setError('Please enter a description')
      return
    }

    try {
      await onSubmit({
        ...formData,
        media: mediaFiles,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post')
    }
  }

  return (
    <Card sx={{ p: 3, borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #ffe9e7', bgcolor: '#ffffff' }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2a1615', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
        Report a New Issue
      </Typography>

      <form onSubmit={handleSubmit}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Title */}
        <TextField
          fullWidth
          label="Issue Title"
          placeholder="e.g., Broken street light near Main Park"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          disabled={loading}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#fff0ef',
              borderRadius: '16px',
              '& fieldset': {
                borderColor: '#ffe9e7',
              },
              '&:hover fieldset': {
                borderColor: '#ffe9e7',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#b7001a',
                boxShadow: '0 2px 4px rgba(183, 0, 26, 0.08)',
              },
            },
            '& .MuiInputBase-input': {
              fontFamily: 'Be Vietnam Pro, sans-serif',
              color: '#2a1615',
            },
            '& .MuiInputLabel-root': {
              fontFamily: 'Be Vietnam Pro, sans-serif',
              color: '#5e3f3c',
            },
          }}
          multiline
          rows={2}
        />

        {/* Description */}
        <TextField
          fullWidth
          label="Description"
          placeholder="Provide details about the issue..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          disabled={loading}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#fff0ef',
              borderRadius: '16px',
              '& fieldset': {
                borderColor: '#ffe9e7',
              },
              '&:hover fieldset': {
                borderColor: '#ffe9e7',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#b7001a',
                boxShadow: '0 2px 4px rgba(183, 0, 26, 0.08)',
              },
            },
            '& .MuiInputBase-input': {
              fontFamily: 'Be Vietnam Pro, sans-serif',
              color: '#2a1615',
            },
            '& .MuiInputLabel-root': {
              fontFamily: 'Be Vietnam Pro, sans-serif',
              color: '#5e3f3c',
            },
          }}
          multiline
          rows={4}
        />

        {/* Category */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#5e3f3c', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
            CATEGORY
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
            {['General', 'Infrastructure', 'Sanitation', 'Safety', 'Health'].map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setFormData({ ...formData, category: cat })}
                variant={formData.category === cat ? 'filled' : 'outlined'}
                sx={{
                  backgroundColor: formData.category === cat ? '#b7001a' : 'transparent',
                  color: formData.category === cat ? 'white' : '#5e3f3c',
                  borderColor: formData.category === cat ? '#b7001a' : '#dde2e5',
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                  fontWeight: 600,
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Image Gallery */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" sx={{ fontWeight: 'bold', color: '#666', display: 'block', mb: 1 }}>
            PHOTOS ({previews.length}/5)
          </Typography>

          {previews.length > 0 && (
            <Grid container spacing={1} sx={{ mb: 2 }}>
              {previews.map((preview, index) => (
                <Grid item xs={6} sm={4} key={index}>
                  <Box sx={{ position: 'relative', paddingBottom: '100%' }}>
                    <img
                      src={preview}
                      alt={`Preview ${index}`}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                      }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveImage(index)}
                      sx={{
                        position: 'absolute',
                        top: -8,
                        right: -8,
                        backgroundColor: 'white',
                        border: '1px solid #ddd',
                        '&:hover': { backgroundColor: '#f5f5f5' },
                      }}
                    >
                      <DeleteIcon sx={{ fontSize: '1rem' }} />
                    </IconButton>
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}

          {previews.length < 5 && (
            <Paper
              onClick={() => fileInputRef.current?.click()}
              sx={{
                p: 3,
                textAlign: 'center',
                border: '2px dashed #dde2e5',
                borderRadius: '16px',
                cursor: 'pointer',
                backgroundColor: '#fff0ef',
                transition: 'all 0.2s',
                '&:hover': {
                  borderColor: '#b7001a',
                  backgroundColor: 'rgba(183, 0, 26, 0.05)',
                },
              }}
            >
              <ImageIcon sx={{ fontSize: '2.5rem', color: '#b7001a', mb: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                Click to add photos
              </Typography>
              <Typography variant="caption" sx={{ color: '#5e3f3c' }}>
                Up to 5 images
              </Typography>
            </Paper>
          )}

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleAddImage}
            style={{ display: 'none' }}
            disabled={loading || previews.length >= 5}
          />
        </Box>

        {/* Submit Button */}
        <Button
          fullWidth
          variant="contained"
          type="submit"
          disabled={loading || !formData.title.trim() || !formData.description.trim()}
          sx={{
            backgroundColor: '#b7001a',
            '&:hover': { backgroundColor: '#8b0010' },
            textTransform: 'none',
            fontWeight: 700,
            fontFamily: 'Be Vietnam Pro, sans-serif',
            py: 1.5,
          }}
          startIcon={loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : <AddIcon />}
        >
          {loading ? 'Creating Post...' : 'Report Issue'}
        </Button>
      </form>
    </Card>
  )
}

interface PostCardProps {
  post: any
  onVote?: (postId: string) => void
  voted?: boolean
  onDelete?: (postId: string) => void
}

export function PostCard({ post, onVote, voted = false, onDelete }: PostCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  const media = Array.isArray(post.media) ? post.media : []
  const currentImage = media.length > 0 ? media[currentImageIndex] : null

  return (
    <Card sx={{ overflow: 'hidden', mb: 2, borderRadius: '20px', border: '1px solid #ffe9e7', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', bgcolor: '#ffffff' }}>
      {/* Status Badges */}
      <Box sx={{ p: 2, pb: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Chip
          label={post.category || 'GENERAL'}
          size="small"
          sx={{
            bgcolor: '#b7001a',
            color: 'white',
            fontSize: '0.7rem',
            fontWeight: 700,
            fontFamily: 'Be Vietnam Pro, sans-serif',
          }}
        />
        <Chip
          label={`WARD ${post.ward_number}`}
          size="small"
          sx={{
            bgcolor: '#e0e0e0',
            color: '#5e3f3c',
            fontSize: '0.7rem',
            fontWeight: 700,
            fontFamily: 'Be Vietnam Pro, sans-serif',
          }}
        />
        {post.completed && (
          <Chip
            label="COMPLETED"
            size="small"
            sx={{
              bgcolor: '#005f90',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 700,
              fontFamily: 'Be Vietnam Pro, sans-serif',
            }}
          />
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: '#2a1615', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
          {post.title}
        </Typography>
        <Typography variant="caption" sx={{ color: '#5e3f3c', display: 'block', mb: 1, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
          {post.description}
        </Typography>
      </CardContent>

      {/* Image with Navigation */}
      {currentImage && (
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <CardMedia
            component="img"
            height="250"
            image={currentImage}
            alt={post.title}
            sx={{ objectFit: 'cover' }}
          />

          {/* Image Counter */}
          {media.length > 1 && (
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                px: 1.5,
                py: 0.5,
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
              }}
            >
              {currentImageIndex + 1} / {media.length}
            </Box>
          )}

          {/* Image Navigation */}
          {media.length > 1 && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: 'rgba(0,0,0,0.3)',
                p: 1,
              }}
            >
              <Button
                size="small"
                onClick={() => setCurrentImageIndex((i) => (i > 0 ? i - 1 : media.length - 1))}
                sx={{ color: 'white', minWidth: 'auto' }}
              >
                ◀
              </Button>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {media.map((_, i) => (
                  <Box
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: i === currentImageIndex ? 'white' : 'rgba(255,255,255,0.5)',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Box>
              <Button
                size="small"
                onClick={() => setCurrentImageIndex((i) => (i < media.length - 1 ? i + 1 : 0))}
                sx={{ color: 'white', minWidth: 'auto' }}
              >
                ▶
              </Button>
            </Box>
          )}
        </Box>
      )}

      {/* Stats & Actions */}
      <Box sx={{ p: 2, bgcolor: '#fff8f7', borderTop: '1px solid #ffe9e7' }}>
        {/* Vote Status */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <ThumbUpIcon sx={{ fontSize: '1.2rem', color: voted ? '#b7001a' : '#5e3f3c' }} />
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                color: post.votes > 0 ? '#2a1615' : '#5e3f3c',
                fontFamily: 'Be Vietnam Pro, sans-serif',
              }}
            >
              {post.votes || 0} {post.votes === 1 ? 'vote' : 'votes'}
            </Typography>
          </Box>

          {post.votes > 0 && (
            <Box sx={{ mb: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
                  Community Support
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#b7001a' }}>
                  {post.votes} votes
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={Math.min((post.votes / 100) * 100, 100)}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#ffe9e7',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: '#b7001a',
                  },
                }}
              />
            </Box>
          )}
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {onVote && (
            <Button
              fullWidth
              variant={voted ? 'contained' : 'outlined'}
              startIcon={<ThumbUpIcon />}
              onClick={() => onVote(post._id || post.id)}
              sx={{
                backgroundColor: voted ? '#b7001a' : 'transparent',
                borderColor: voted ? '#b7001a' : '#dde2e5',
                color: voted ? 'white' : '#5e3f3c',
                textTransform: 'none',
                fontWeight: 700,
                fontFamily: 'Be Vietnam Pro, sans-serif',
                '&:hover': {
                  borderColor: '#b7001a',
                  backgroundColor: voted ? '#8b0010' : 'rgba(183, 0, 26, 0.05)',
                },
              }}
            >
              {voted ? '✓ VOTED' : 'VOTE PRIORITY'}
            </Button>
          )}

          {onDelete && (
            <Button
              variant="outlined"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteConfirm(true)}
              sx={{
                borderColor: '#dde2e5',
                color: '#5e3f3c',
                fontFamily: 'Be Vietnam Pro, sans-serif',
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#b7001a',
                  color: '#b7001a',
                  backgroundColor: 'rgba(183, 0, 26, 0.05)',
                },
              }}
            >
              Delete
            </Button>
          )}
        </Box>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirm} onClose={() => setDeleteConfirm(false)}>
        <DialogTitle sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', fontWeight: 700, color: '#2a1615' }}>
          Delete Post?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
            Are you sure you want to delete this post?
          </Typography>
        </DialogContent>
        <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
          <Button
            onClick={() => setDeleteConfirm(false)}
            sx={{
              fontFamily: 'Be Vietnam Pro, sans-serif',
              color: '#5e3f3c',
              textTransform: 'none',
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              onDelete?.(post._id || post.id)
              setDeleteConfirm(false)
            }}
            variant="contained"
            sx={{
              backgroundColor: '#b7001a',
              textTransform: 'none',
              fontFamily: 'Be Vietnam Pro, sans-serif',
              '&:hover': { backgroundColor: '#8b0010' },
            }}
          >
            Delete
          </Button>
        </Box>
      </Dialog>
    </Card>
  )
}
