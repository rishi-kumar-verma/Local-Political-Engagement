'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button, Chip, IconButton, Dialog, DialogTitle, DialogContent } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import ShareIcon from '@mui/icons-material/Share'
import ReportIcon from '@mui/icons-material/Report'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import StarIcon from '@mui/icons-material/Star'

export default function PostDetailPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string

  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [voted, setVoted] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [shareDialog, setShareDialog] = useState(false)
  const [comments, setComments] = useState<any[]>([])
  const [userRating, setUserRating] = useState(0)
  const [userComment, setUserComment] = useState('')

  useEffect(() => {
    const loadPost = async () => {
      try {
        // Mock post data based on the design
        const mockPost = {
          id: postId,
          title: 'Broken Street Light on Main Road',
          description: 'The street light at the intersection of Main Road and Oak Street has been broken for over a week. This is causing safety concerns for pedestrians and drivers, especially at night. The area becomes very dark and visibility is poor.',
          status: 'In Progress',
          statusColor: '#FF9800',
          location: 'Main Road & Oak Street, Ward 12',
          category: 'Infrastructure',
          priority: 'High',
          reportedBy: 'John Doe',
          reportedDate: '2024-01-15',
          assignedTo: 'Rajesh Kumar',
          estimatedCompletion: '2024-01-25',
          media: [
            '/images/street-light-1.jpg',
            '/images/street-light-2.jpg',
            '/images/street-light-3.jpg'
          ],
          upvotes: 24,
          comments: [
            {
              id: '1',
              author: 'Amit Singh',
              rating: 4,
              content: 'This is a serious safety issue. I\'ve seen several accidents in this area at night. Hope it gets fixed soon!',
              timestamp: '2 days ago',
              likes: 12
            },
            {
              id: '2',
              author: 'Priya Sharma',
              rating: 5,
              content: 'Great that this was reported. The ward councillor should prioritize this immediately.',
              timestamp: '1 day ago',
              likes: 8
            }
          ]
        }
        setPost(mockPost)
        setComments(mockPost.comments)
      } catch (err) {
        setError('Failed to load post')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [postId])

  const handleVote = () => {
    setVoted(!voted)
  }

  const handleSubmitReview = () => {
    if (userRating > 0 && userComment.trim()) {
      const newComment = {
        id: `comment_${Date.now()}`,
        author: 'You',
        rating: userRating,
        content: userComment,
        timestamp: 'just now',
        likes: 0
      }
      setComments([newComment, ...comments])
      setUserRating(0)
      setUserComment('')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff8f7] flex items-center justify-center">
        <div className="text-[#b7001a]">Loading...</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-[#fff8f7] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">{error || 'Post not found'}</div>
          <button
            onClick={() => router.back()}
            className="bg-[#b7001a] text-white px-4 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const media = post.media || []
  const currentImage = media.length > 0 ? media[currentImageIndex] : null

  return (
    <div className="min-h-screen bg-[#fff8f7] pb-20">
      {/* Header */}
      <div className="bg-[#fff0ef] px-4 py-3 flex items-center gap-3 border-b border-[#ffe9e7] sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-[#b7001a] hover:bg-[#ffe9e7] rounded-full p-2">
          <ArrowBackIcon />
        </button>
        <h1 className="text-lg font-bold text-[#2a1615] font-['Be_Vietnam_Pro']">Issue Details</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-4">
        {/* Media Gallery */}
        {media.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 overflow-hidden">
            <div className="relative">
              <img
                src={currentImage}
                alt={post.title}
                className="w-full h-64 object-cover"
              />
              {media.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : media.length - 1))}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev < media.length - 1 ? prev + 1 : 0))}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                    {media.map((_: string, index: number) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Issue Details */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <div className="flex items-start justify-between mb-3">
            <h2 className="text-xl font-bold text-[#2a1615] flex-1">{post.title}</h2>
            <Chip
              label={post.status}
              sx={{
                backgroundColor: post.statusColor,
                color: 'white',
                fontWeight: 'bold'
              }}
            />
          </div>

          <div className="flex items-center gap-2 mb-3">
            <LocationOnIcon sx={{ color: '#b7001a', fontSize: 16 }} />
            <span className="text-gray-700 text-sm">{post.location}</span>
          </div>

          <p className="text-gray-700 mb-4 leading-relaxed">{post.description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold text-[#2a1615]">Category:</span>
              <span className="ml-2 text-gray-700">{post.category}</span>
            </div>
            <div>
              <span className="font-semibold text-[#2a1615]">Priority:</span>
              <span className="ml-2 text-[#b7001a] font-semibold">{post.priority}</span>
            </div>
            <div>
              <span className="font-semibold text-[#2a1615]">Reported:</span>
              <span className="ml-2 text-gray-700">{post.reportedDate}</span>
            </div>
            <div>
              <span className="font-semibold text-[#2a1615]">Assigned to:</span>
              <span className="ml-2 text-gray-700">{post.assignedTo}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleVote}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                  voted
                    ? 'bg-[#b7001a] text-white border-[#b7001a]'
                    : 'bg-white text-[#b7001a] border-[#b7001a] hover:bg-[#ffe9e7]'
                }`}
              >
                <ThumbUpIcon sx={{ fontSize: 16 }} />
                <span className="font-semibold">{voted ? post.upvotes + 1 : post.upvotes}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <ShareIcon sx={{ fontSize: 16 }} />
                <span>Share</span>
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
              <ReportIcon sx={{ fontSize: 16 }} />
              <span>Report</span>
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <h3 className="text-lg font-semibold text-[#2a1615] mb-4">Reviews & Comments</h3>

          {/* Add Review */}
          <div className="border border-gray-200 rounded-lg p-4 mb-4">
            <h4 className="font-semibold text-[#2a1615] mb-2">Add Your Review</h4>
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setUserRating(star)}
                  className={`text-2xl ${star <= userRating ? 'text-[#b7001a]' : 'text-gray-300'}`}
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              value={userComment}
              onChange={(e) => setUserComment(e.target.value)}
              placeholder="Share your thoughts about this issue..."
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#b7001a] focus:border-transparent"
              rows={3}
            />
            <button
              onClick={handleSubmitReview}
              disabled={userRating === 0 || !userComment.trim()}
              className="mt-3 bg-[#b7001a] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#a00016] disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Submit Review
            </button>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#b7001a] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {comment.author.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-[#2a1615]">{comment.author}</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-sm ${star <= comment.rating ? 'text-[#b7001a]' : 'text-gray-300'}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-gray-500 text-sm">{comment.timestamp}</span>
                    </div>
                    <p className="text-gray-700 mb-2">{comment.content}</p>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#b7001a] text-sm">
                      <ThumbUpIcon sx={{ fontSize: 14 }} />
                      <span>{comment.likes}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          <Link href="/feed" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">home</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link href="/leaders" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">groups</span>
            <span className="text-xs mt-1">Leaders</span>
          </Link>
          <Link href="/post/create" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">add_circle</span>
            <span className="text-xs mt-1">Report</span>
          </Link>
          <Link href="/voted-posts" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">check_circle</span>
            <span className="text-xs mt-1">Voted</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">person</span>
            <span className="text-xs mt-1">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

