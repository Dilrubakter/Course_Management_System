import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const CommentPage = () => {

    const navigate = useNavigate()

    const [comments, setComments] = useState([
         ])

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
        <div className="max-w-3xl mx-auto p-6 space-y-8">
            <h1 className="text-4xl font-extrabold text-gray-900 text-center">
                Comments
            </h1>

            {/* Comment Input Form */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                <h2 className="text-xl font-semibold mb-4">Add a Comment</h2>

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Your name"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <textarea
                        rows={4}
                        placeholder="Your comment"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    {error && (
                        <p className="text-red-600 text-sm font-medium">
                            {error}
                        </p>
                    )}

                    <button
                        onClick={handleAddComment}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition focus:outline-none focus:ring-4 focus:ring-blue-400">
                        Post Comment
                    </button>
                </div>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
                {comments.length === 0 && (
                    <p className="text-gray-600 text-center">
                        No comments yet.
                    </p>
                )}

                {comments.map(({ id, author, text }) => (
                    <div
                        key={id}
                        className="bg-white p-5 rounded-xl shadow border border-gray-200">
                        <p className="text-gray-800 whitespace-pre-line">
                            {text}
                        </p>
                        <p className="mt-4 text-sm font-semibold text-blue-600">
                            {author}
                        </p>
                    </div>
                ))}
            </div>
            <button
                onClick={() => navigate(-1)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                ← Back
            </button>
            <div>
                <Sidebar></Sidebar>
            </div>
        </div>
    )
}

export default CommentPage
