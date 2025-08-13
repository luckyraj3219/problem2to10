'use client'

import { useState } from 'react'

export interface CommentData {
  id: string
  text: string
  author: string
  timestamp: Date
  replies: CommentData[]
}

interface CommentProps {
  comment: CommentData
  onAddReply: (parentId: string, text: string, author: string) => void
  depth?: number
}

export default function Comment({ comment, onAddReply, depth = 0 }: CommentProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [replyAuthor, setReplyAuthor] = useState('')
  const maxDepth = 5

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (replyText.trim() && replyAuthor.trim()) {
      onAddReply(comment.id, replyText.trim(), replyAuthor.trim())
      setReplyText('')
      setReplyAuthor('')
      setShowReplyForm(false)
    }
  }

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  if (depth > maxDepth) {
    return (
      <div className="ml-8 text-gray-500 text-sm italic">
        Maximum nesting depth reached
      </div>
    )
  }

  return (
    <div className="mb-4">
      <div className={`bg-white rounded-lg shadow-sm border-l-4 border-blue-500 p-4 ${depth > 0 ? 'ml-8' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {comment.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <span className="font-semibold text-gray-800">{comment.author}</span>
              <span className="text-gray-500 text-sm ml-2">
                {formatTimestamp(comment.timestamp)}
              </span>
            </div>
          </div>
        </div>
        
        <p className="text-gray-700 mb-3">{comment.text}</p>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {showReplyForm ? 'Cancel Reply' : 'Reply'}
          </button>
          
          <span className="text-gray-400 text-sm">
            {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
          </span>
        </div>
      </div>

      {showReplyForm && (
        <div className={`ml-8 mb-4 ${depth > 0 ? 'ml-16' : ''}`}>
          <form onSubmit={handleSubmitReply} className="bg-gray-50 rounded-lg p-4">
            <div className="mb-3">
              <input
                type="text"
                value={replyAuthor}
                onChange={(e) => setReplyAuthor(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your reply..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="flex space-x-2">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Post Reply
              </button>
              <button
                type="button"
                onClick={() => setShowReplyForm(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {comment.replies.length > 0 && (
        <div className="mt-4">
          {comment.replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              onAddReply={onAddReply}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}
