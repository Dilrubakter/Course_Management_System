import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const CommentPage = () => {
    const navigate = useNavigate()

    const [comments, setComments] = useState([])
    const [author, setAuthor] = useState('')
    const [text, setText] = useState('')
    const [error, setError] = useState('')

    const handleAddComment = () => {
        if (!author.trim() || !text.trim()) {
            setError('Please enter both name and comment.')
            return
        }
        const newComment = {
            id: Date.now(),
            author: author.trim(),
            text: text.trim()
        }
        setComments((prev) => [newComment, ...prev])
        setAuthor('')
        setText('')
        setError('')
    }

    return (
        <div
            className="min-h-screen p-6 
      bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]
      text-white">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mt-6 px-5 py-2 rounded-xl 
                     bg-gradient-to-r from-sky-400 to-blue-500 text-white 
                     shadow hover:scale-105 transition">
                ← Back
            </button>
            <div className="max-w-3xl mx-auto space-y-8">
                <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                    Comments
                </h1>

                {/* Comment Input Form */}
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/10">
                    <h2 className="text-center text-2xl font-semibold mb-4">
                        Add a Comment
                    </h2>

                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Your name"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="mt-1 w-full p-3 rounded-xl"
                        />
                        <textarea
                            rows={4}
                            placeholder="Your comment"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800/60 text-gray-200 
                         placeholder-gray-400 border border-white/10 resize-none 
                         focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
                        />
                        {error && (
                            <p className="text-red-400 text-sm font-medium">
                                {error}
                            </p>
                        )}

                        <button
                            onClick={handleAddComment}
                            className="px-6 py-3 rounded-xl font-medium 
                         bg-gradient-to-r from-sky-400 to-blue-500 text-white 
                         shadow-md hover:scale-105 transition">
                            Post Comment
                        </button>
                    </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                    {comments.length === 0 && (
                        <p className="text-gray-400 text-center">
                            No comments yet.
                        </p>
                    )}

                    {comments.map(({ id, author, text }) => (
                        <div
                            key={id}
                            className="bg-white/5 backdrop-blur-xl p-5 rounded-xl shadow border border-white/10">
                            <p className="text-gray-200 whitespace-pre-line">
                                {text}
                            </p>
                            <p className="mt-4 text-sm font-semibold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                                {author}
                            </p>
                        </div>
                    ))}
                </div>

                <Sidebar />
            </div>
        </div>
    )
}

export default CommentPage
