"use client"
import { fetchPosts } from '../lib/apiClient'
import { useT } from '../lib/i18n'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Button,
  Typography,
  Grid,
  LinearProgress,
  TextField,
  InputAdornment,
} from '@mui/material'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import ChatIcon from '@mui/icons-material/Chat'
import SearchIcon from '@mui/icons-material/Search'
import AddIcon from '@mui/icons-material/Add'

export default function Home() {
  const router = useRouter()
  const [posts, setPosts] = useState([])
  const { t } = useT()
  const [voted, setVoted] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchPosts().then(setPosts).catch(() => {
      // ignore
    })
  }, [])

  const handleVote = (id: string) => {
    const newVoted = new Set(voted)
    if (newVoted.has(id)) {
      newVoted.delete(id)
    } else {
      newVoted.add(id)
    }
    setVoted(newVoted)
  }

  return (
    <Box sx={{ pb: 12 }}>
      {/* Create Post Button */}
      <Box sx={{ p: 2, bgcolor: '#fff8f7' }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => router.push('/post/create')}
          sx={{
            backgroundColor: '#b7001a',
            '&:hover': { backgroundColor: '#8b0010' },
            textTransform: 'none',
            fontWeight: 'bold',
            py: 1.5,
          }}
        >
          Report an Issue
        </Button>
      </Box>

      {/* Search Bar */}
      <Box sx={{ p: 2, bgcolor: '#fff8f7' }}>
        <TextField
          fullWidth
          placeholder="Search issues..."
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{
            bgcolor: '#fff0ef',
            borderRadius: '20px',
            '& .MuiOutlinedInput-root': {
              border: '1px solid #ffe9e7',
              '&.Mui-focused': {
                borderColor: '#b7001a',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              },
            },
          }}
        />
      </Box>

      {/* Issues Grid */}
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          {posts && posts.length ? (
            posts.map((post: any) => (
              <Grid item xs={12} key={post._id}>
                <Card sx={{
                  overflow: 'hidden',
                  borderRadius: '20px',
                  border: '1px solid #ffe9e7',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                }}>
                  {/* Status Badges */}
                  <Box sx={{ p: 1, pb: 0, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={post.category || 'GENERAL'}
                      size="small"
                      sx={{
                        bgcolor: '#b7001a',
                        color: 'white',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                      }}
                    />
                    {post.completed && (
                      <Chip
                        label="COMPLETED"
                        size="small"
                        sx={{
                          bgcolor: '#4caf50',
                          color: 'white',
                          fontSize: '0.7rem',
                          fontWeight: 'bold',
                        }}
                      />
                    )}
                  </Box>

                  {/* Card Content */}
                  <CardContent sx={{ pb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: '#2a1615', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                      {post.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: '#5e3f3c', display: 'block', mb: 1, fontFamily: "'Be Vietnam Pro', sans-serif" }}
                    >
                      {post.description}
                    </Typography>
                  </CardContent>

                  {/* Image */}
                  {post.media && post.media.length > 0 && (
                    <CardMedia
                      component="img"
                      height="200"
                      image={post.media[0]}
                      alt={post.title}
                      sx={{ objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => router.push(`/post/${post._id}`)}
                    />
                  )}

                  {/* Stats & Vote Button */}
                  <Box
                    sx={{
                      p: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: '#fff8f7',
                      borderTop: '1px solid #ffe9e7',
                    }}
                  >
                    <Box sx={{ display: 'flex', gap: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <ThumbUpIcon sx={{ fontSize: '1.2rem', color: '#5e3f3c' }} />
                        <Typography variant="caption" sx={{ fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                          {post.votes || 0}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <ChatIcon sx={{ fontSize: '1.2rem', color: '#5e3f3c' }} />
                        <Typography variant="caption" sx={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{post.comments || 0}</Typography>
                      </Box>
                    </Box>
                    <Button
                      variant={voted.has(post._id) ? 'contained' : 'outlined'}
                      size="small"
                      sx={{
                        backgroundColor: voted.has(post._id) ? '#b7001a' : 'transparent',
                        borderColor: voted.has(post._id) ? '#b7001a' : '#ffe9e7',
                        color: voted.has(post._id) ? 'white' : '#5e3f3c',
                        textTransform: 'none',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                      }}
                      onClick={() => handleVote(post._id)}
                    >
                      {voted.has(post._id) ? '✓ VOTED' : 'VOTE PRIORITY'}
                    </Button>
                  </Box>

                  {/* Progress Bar (if status exists) */}
                  {post.progress !== undefined && (
                    <Box sx={{ p: 2, pt: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#2a1615', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                          Overall Progress
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>{post.progress}%</Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={post.progress}
                        sx={{
                          height: '8px',
                          borderRadius: '4px',
                          backgroundColor: '#ffe9e7',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: '#b7001a',
                          },
                        }}
                      />
                    </Box>
                  )}
                </Card>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography sx={{ color: '#2a1615', fontFamily: "'Be Vietnam Pro', sans-serif" }}>{t('no_posts')}</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Box>
    </Box>
  )
}
