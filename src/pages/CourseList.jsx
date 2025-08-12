import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const CourseListPage = () => {
    const navigate = useNavigate()

    const [courses, setCourses] = useState([
        {
            id: 1,
            title: 'React Fundamentals',
            category: 'Programming',
            difficulty: 'Beginner',
            thumbnail: '/src/images/react.png',
            description: 'Learn the basics of React development'
        },
        {
            id: 2,
            title: 'Advanced JavaScript',
            category: 'Programming',
            difficulty: 'Advanced',
            thumbnail: '/src/images/Js.png',
            description: 'Master advanced JavaScript concepts'
        },
        {
            id: 3,
            title: 'Digital Marketing Basics',
            category: 'Marketing',
            difficulty: 'Beginner',
            thumbnail: '/src/images/market.png',
            description: 'Introduction to digital marketing'
        },
        {
            id: 4,
            title: 'Python Data Science',
            category: 'Data Science',
            difficulty: 'Intermediate',
            thumbnail: '/src/images/python.png',
            description: 'Data analysis with Python'
        }
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedDifficulty, setSelectedDifficulty] = useState('')
    const [sortOrder, setSortOrder] = useState('asc')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedCourses, setSelectedCourses] = useState([])
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)

    const coursesPerPage = 10
    const categories = [...new Set(courses.map((course) => course.category))]
    const difficulties = ['Beginner', 'Intermediate', 'Advanced']

    const filteredAndSortedCourses = useMemo(() => {
        let filtered = courses.filter((course) => {
            const matchesSearch =
                course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.category.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory =
                !selectedCategory || course.category === selectedCategory
            const matchesDifficulty =
                !selectedDifficulty || course.difficulty === selectedDifficulty
            return matchesSearch && matchesCategory && matchesDifficulty
        })

        filtered.sort((a, b) => {
            const comparison = a.title.localeCompare(b.title)
            return sortOrder === 'asc' ? comparison : -comparison
        })

        return filtered
    }, [courses, searchTerm, selectedCategory, selectedDifficulty, sortOrder])

    const totalPages = Math.ceil(
        filteredAndSortedCourses.length / coursesPerPage
    )
    const startIndex = (currentPage - 1) * coursesPerPage
    const paginatedCourses = filteredAndSortedCourses.slice(
        startIndex,
        startIndex + coursesPerPage
    )

    const handleSelectCourse = (courseId) => {
        setSelectedCourses((prev) =>
            prev.includes(courseId)
                ? prev.filter((id) => id !== courseId)
                : [...prev, courseId]
        )
    }

    const handleSelectAll = () => {
        if (selectedCourses.length === paginatedCourses.length) {
            setSelectedCourses([])
        } else {
            setSelectedCourses(paginatedCourses.map((course) => course.id))
        }
    }

    const handleDeleteSelected = () => {
        setCourses((prev) =>
            prev.filter((course) => !selectedCourses.includes(course.id))
        )
        setSelectedCourses([])
        setShowDeleteDialog(false)
    }

    const handleEditCourse = (courseId) => {
        console.log('Navigating to edit page for courseId:', courseId)
        navigate(`/courses/edit/${courseId}`)
    }

    const handleDeleteCourse = (courseId) => {
        setCourses((prev) => prev.filter((course) => course.id !== courseId))
    }

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner':
                return 'bg-green-100 text-green-800'
            case 'Intermediate':
                return 'bg-yellow-100 text-yellow-800'
            case 'Advanced':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-center text-3xl font-bold text-gray-900">
                    Course Management
                </h1>
                {selectedCourses.length > 0 && (
                    <button
                        onClick={() => setShowDeleteDialog(true)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                        🗑️ Delete Selected ({selectedCourses.length})
                    </button>
                )}
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            🔍
                        </span>
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="">All Categories</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="">All Difficulty Levels</option>
                        {difficulties.map((difficulty) => (
                            <option key={difficulty} value={difficulty}>
                                {difficulty}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="asc">Sort A-Z</option>
                        <option value="desc">Sort Z-A</option>
                    </select>
                </div>
            </div>

            {/* Course Grid */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-4 border-b">
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={
                                selectedCourses.length ===
                                    paginatedCourses.length &&
                                paginatedCourses.length > 0
                            }
                            onChange={handleSelectAll}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-gray-700">
                            Select All ({filteredAndSortedCourses.length}{' '}
                            courses)
                        </span>
                    </label>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                    {paginatedCourses.map((course) => (
                        <div
                            key={course.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-4">
                                <input
                                    type="checkbox"
                                    checked={selectedCourses.includes(
                                        course.id
                                    )}
                                    onChange={() =>
                                        handleSelectCourse(course.id)
                                    }
                                    className="mt-2 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                />

                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="w-10 object-cover rounded-lg flex-shrink-0 cursor-pointer"
                                    onClick={() =>
                                        navigate(
                                            `/courses/${course.title.replace(
                                                /\s+/g,
                                                ''
                                            )}`
                                        )
                                    }
                                />

                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div
                                            className="cursor-pointer"
                                            onClick={() =>
                                                navigate(
                                                    `/courses/${course.title.replace(
                                                        /\s+/g,
                                                        ''
                                                    )}`
                                                )
                                            }>
                                            <h3 className="font-semibold text-lg text-gray-900">
                                                {course.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm mt-1">
                                                {course.description}
                                            </p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                    {course.category}
                                                </span>
                                                <span
                                                    className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(
                                                        course.difficulty
                                                    )}`}>
                                                    {course.difficulty}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 ml-4">
                                            <button
                                                onClick={() =>
                                                    handleEditCourse(course.id)
                                                }
                                                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                                Edit
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleDeleteCourse(
                                                        course.id
                                                    )
                                                }
                                                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-between items-center p-6 border-t">
                        <span className="text-sm text-gray-700">
                            Showing {startIndex + 1} to{' '}
                            {Math.min(
                                startIndex + coursesPerPage,
                                filteredAndSortedCourses.length
                            )}{' '}
                            of {filteredAndSortedCourses.length} courses
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() =>
                                    setCurrentPage((prev) =>
                                        Math.max(prev - 1, 1)
                                    )
                                }
                                disabled={currentPage === 1}
                                className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                ←
                            </button>
                            <div className="flex gap-1">
                                {[...Array(totalPages)].map((_, index) => (
                                    <button
                                        key={index + 1}
                                        onClick={() =>
                                            setCurrentPage(index + 1)
                                        }
                                        className={`px-3 py-1 rounded-lg ${
                                            currentPage === index + 1
                                                ? 'bg-blue-600 text-white'
                                                : 'border hover:bg-gray-50'
                                        }`}>
                                        {index + 1}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() =>
                                    setCurrentPage((prev) =>
                                        Math.min(prev + 1, totalPages)
                                    )
                                }
                                disabled={currentPage === totalPages}
                                className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {showDeleteDialog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            Confirm Delete
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete{' '}
                            {selectedCourses.length} selected course(s)? This
                            action cannot be undone.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowDeleteDialog(false)}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteSelected}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-end">
                <button
                    onClick={() => navigate(-1)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                    ← Back
                </button>
            </div>

            <div>
                <Sidebar />
            </div>
        </div>
    )
}

export default CourseListPage
