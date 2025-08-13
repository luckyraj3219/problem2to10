'use client'

import { useState } from 'react'
import Comment, { CommentData } from './components/Comment'

export default function Home() {
  const [comments, setComments] = useState<CommentData[]>([
    {
      id: '1',
      text: 'This is a great article! I learned so much from it.',
      author: 'John Doe',
      timestamp: new Date('2024-01-15T10:30:00'),
      replies: [
        {
          id: '1-1',
          text: 'I completely agree! The examples were very helpful.',
          author: 'Jane Smith',
          timestamp: new Date('2024-01-15T11:00:00'),
          replies: [
            {
              id: '1-1-1',
              text: 'Yes, especially the practical implementation part.',
              author: 'Mike Johnson',
              timestamp: new Date('2024-01-15T11:30:00'),
              replies: []
            }
          ]
        },
        {
          id: '1-2',
          text: 'I have a question about the third section. Could you clarify?',
          author: 'Bob Wilson',
          timestamp: new Date('2024-01-15T12:00:00'),
          replies: []
        }
      ]
    },
    {
      id: '2',
      text: 'I found some parts confusing. Could you explain more about the advanced concepts?',
      author: 'Alice Brown',
      timestamp: new Date('2024-01-15T09:15:00'),
      replies: [
        {
          id: '2-1',
          text: 'I can help explain that! Which specific concept are you referring to?',
          author: 'David Lee',
          timestamp: new Date('2024-01-15T09:45:00'),
          replies: []
        }
      ]
    }
  ])

  const [newCommentText, setNewCommentText] = useState('')
  const [newCommentAuthor, setNewCommentAuthor] = useState('')

  const addNewComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newCommentText.trim() && newCommentAuthor.trim()) {
      const newComment: CommentData = {
        id: Date.now().toString(),
        text: newCommentText.trim(),
        author: newCommentAuthor.trim(),
        timestamp: new Date(),
        replies: []
      }
      
      setComments(prev => [newComment, ...prev])
      setNewCommentText('')
      setNewCommentAuthor('')
    }
  }

  const addReply = (parentId: string, text: string, author: string) => {
    const addReplyToComment = (commentList: CommentData[]): CommentData[] => {
      return commentList.map(comment => {
        if (comment.id === parentId) {
          const newReply: CommentData = {
            id: `${comment.id}-${Date.now()}`,
            text,
            author,
            timestamp: new Date(),
            replies: []
          }
          return {
            ...comment,
            replies: [...comment.replies, newReply]
          }
        }
        
        if (comment.replies.length > 0) {
          return {
            ...comment,
            replies: addReplyToComment(comment.replies)
          }
        }
        
        return comment
      })
    }
    
    setComments(addReplyToComment)
  }

  const getTotalComments = (commentList: CommentData[]): number => {
    return commentList.reduce((total, comment) => {
      return total + 1 + getTotalComments(comment.replies)
    }, 0)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Comment Section
          </h1>
          <p className="text-gray-600 text-lg">
            A nested comment system with recursive rendering
          </p>
          <div className="mt-2 text-sm text-gray-500">
            Total Comments: {getTotalComments(comments)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Add New Comment</h2>
          <form onSubmit={addNewComment} className="space-y-4">
            <div>
              <input
                type="text"
                value={newCommentAuthor}
                onChange={(e) => setNewCommentAuthor(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Write your comment..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Post Comment
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Comments ({comments.length})
          </h2>
          
          {comments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No comments yet. Be the first to comment!</p>
            </div>
          ) : (
            comments.map((comment) => (
              <Comment
                key={comment.id}
                comment={comment}
                onAddReply={addReply}
              />
            ))
          )}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-800 mb-3">Features</h3>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Add new top-level comments</li>
            <li>• Reply to any comment (nested replies)</li>
            <li>• Recursive rendering of comment threads</li>
            <li>• Maximum nesting depth of 5 levels</li>
            <li>• Timestamps for all comments</li>
            <li>• Author avatars with initials</li>
            <li>• In-memory data storage</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
