import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

class ErrorBoundary extends React.Component {
    state = { hasError: false, error: null }

    static getDerivedStateFromError(error) {
        return { hasError: true, error }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="max-w-4xl mx-auto p-6 text-center">
                    <h1 className="text-3xl font-bold text-red-500">
                        ⚠️ Error
                    </h1>
                    <p className="text-gray-400 mt-2">
                        {this.state.error?.message}
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform">
                        Reload
                    </button>
                </div>
            )
        }
        return this.props.children
    }
}

export default function CourseEditPage() {
    const navigate = useNavigate()
    const { courseId } = useParams()
    const { state } = useLocation()

    const initialCourses = [
        {
            id: 1,
            title: 'React Fundamentals',
            category: 'Programming',
            difficulty: 'Beginner',
            thumbnail: '/src/images/react.png',
            description: 'Learn React basics'
        },
        {
            id: 2,
            title: 'Advanced JavaScript',
            category: 'Programming',
            difficulty: 'Advanced',
            thumbnail: '/src/images/Js.png',
            description: 'Master JavaScript'
        },
        {
            id: 3,
            title: 'Digital Marketing Basics',
            category: 'Marketing',
            difficulty: 'Beginner',
            thumbnail: '/src/images/market.png',
            description: 'Learn marketing'
        },
        {
            id: 4,
            title: 'Python Data Science',
            category: 'Data Science',
            difficulty: 'Intermediate',
            thumbnail: '/src/images/python.png',
            description: 'Analyze with Python'
        }
    ]

    const [course, setCourse] = useState(null)
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        difficulty: '',
        thumbnail: ''
    })
    const [errors, setErrors] = useState({})

    useEffect(() => {
        const foundCourse = initialCourses.find(
            (c) => c.id === parseInt(courseId)
        )
        if (foundCourse) setCourse(foundCourse)
        setFormData(
            foundCourse || {
                title: '',
                description: '',
                category: '',
                difficulty: '',
                thumbnail: ''
            }
        )
    }, [courseId])

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value })

    const handleSave = (e) => {
        e.preventDefault()
        const newErrors = { title: !formData.title && 'Title is required' }
        if (newErrors.title) return setErrors(newErrors)
        const updatedCourse = { id: parseInt(courseId), ...formData }
        state?.updateCourse?.(updatedCourse)
        navigate(-1)
    }

    const handleCancel = () => navigate(-1)

    if (!course)
        return <div className="text-center p-6 text-white">Loading...</div>

    return (
        <ErrorBoundary>
            <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden font-sans">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]"></div>

                {/* Glass Form */}
                <div className="relative w-full max-w-3xl p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl z-10">
                    <h1 className="text-center text-4xl font-extrabold mb-8 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Edit Course
                    </h1>

                    <form onSubmit={handleSave} className="space-y-6">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="mt-1 w-full p-3 rounded-xl"
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-400">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className="mt-1 w-full p-3 rounded-xl"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Category
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="mt-1 w-full p-3 rounded-xl"
                            />
                        </div>

                        {/* Difficulty */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Difficulty
                            </label>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="mt-1 w-full p-3 rounded-xl">
                                <option value="">Select</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">
                                    Intermediate
                                </option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        {/* Thumbnail */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Thumbnail URL
                            </label>
                            <input
                                type="text"
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                className="mt-1 w-full p-3 rounded-xl"
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-4 pt-4">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-5 py-2 rounded-xl border border-white/20 text-gray-300 hover:bg-white/10 transition">
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform">
                                Save
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <Sidebar />
                    </div>
                    
                </div>
            </div>
        </ErrorBoundary>
    )
}
