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
                    <h1 className="text-2xl font-bold text-red-600">Error</h1>
                    <p className="text-gray-600 mt-2">
                        {this.state.error?.message}
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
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

    if (!course) return <div className="text-center p-6">Loading...</div>

    return (
        <ErrorBoundary>
            <div className=" p-2 min-h-screen bg-white">
                <div className="bg-gradient-to-r  from-gray-300 from-blue-10 rounded-xl shadow-lg p-6">
                    <h1 className=" text-center text-3xl font-bold text-gray-700 mb-6">
                        Edit Course
                    </h1>
                    <form onSubmit={handleSave} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                rows="3"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Category
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Difficulty
                            </label>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                <option value="">Select</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">
                                    Intermediate
                                </option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Thumbnail URL
                            </label>
                            <input
                                type="text"
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div className="flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100">
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                Save
                            </button>
                        </div>
                    </form>
                </div>
                <div className="mt-6">
                    <Sidebar />
                </div>
            </div>
        </ErrorBoundary>
    )
}
