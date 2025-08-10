import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'
const CourseDetailPage = ({ courses }) => {
    const { courseId } = useParams()
    const navigate = useNavigate()

    // Mock course data - replace with actual API call
    const [course, setCourse] = useState(null)
    const [expandedSections, setExpandedSections] = useState({})
    const [completedLessons, setCompletedLessons] = useState(new Set())
    const [loading, setLoading] = useState(true)

    // Mock data - replace with actual data fetching
    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            const mockCourse = {
                id: parseInt(courseId),
                title: 'React Fundamentals',
                description:
                    'Learn the basics of React development including components, state management, and modern React patterns. This comprehensive course will take you from beginner to intermediate level.',
                thumbnail: '/src/images/react.png',
                category: 'Programming',
                difficulty: 'Beginner',
                sections: [
                    {
                        id: 1,
                        title: 'Getting Started',
                        lessons: [
                            {
                                id: 1,
                                title: 'Introduction to React',
                                duration: '10 min',
                                content: `
                  <h2>Welcome to React!</h2>
                  <p>React is a popular JavaScript library for building user interfaces...</p>
                  <ul>
                    <li>Component-based architecture</li>
                    <li>Virtual DOM</li>
                    <li>Declarative programming</li>
                  </ul>
                `
                            },
                            {
                                id: 2,
                                title: 'Setting up Development Environment',
                                duration: '15 min',
                                content: `
                  <h2>Development Setup</h2>
                  <p>Let's set up your development environment for React development.</p>
                  <ol>
                    <li>Install Node.js</li>
                    <li>Install Create React App</li>
                    <li>Create your first project</li>
                  </ol>
                `
                            }
                        ]
                    },
                    {
                        id: 2,
                        title: 'React Components',
                        lessons: [
                            {
                                id: 3,
                                title: 'Understanding Components',
                                duration: '20 min',
                                content: `
                  <h2>React Components</h2>
                  <p>Components are the building blocks of React applications...</p>
                  <pre><code>function Welcome(props) {
  return &lt;h1&gt;Hello, {props.name}!&lt;/h1&gt;;
}</code></pre>
                `
                            },
                            {
                                id: 4,
                                title: 'Props and State',
                                duration: '25 min',
                                content: `
                  <h2>Props vs State</h2>
                  <p>Understanding the difference between props and state is crucial...</p>
                  <blockquote>
                    Props are read-only and passed from parent to child components.
                  </blockquote>
                `
                            }
                        ]
                    },
                    {
                        id: 3,
                        title: 'Advanced Concepts',
                        lessons: [
                            {
                                id: 5,
                                title: 'Hooks Introduction',
                                duration: '30 min',
                                content: `
                  <h2>React Hooks</h2>
                  <p>Hooks let you use state and other React features without writing a class...</p>
                `
                            }
                        ]
                    }
                ]
            }
            setCourse(mockCourse)
            setLoading(false)

            // Load progress from localStorage
            const savedProgress = localStorage.getItem(
                `course-${courseId}-progress`
            )
            if (savedProgress) {
                setCompletedLessons(new Set(JSON.parse(savedProgress)))
            }
        }, 1000)
    }, [courseId])

    // Save progress to localStorage
    useEffect(() => {
        if (completedLessons.size > 0) {
            localStorage.setItem(
                `course-${courseId}-progress`,
                JSON.stringify([...completedLessons])
            )
        }
    }, [completedLessons, courseId])

    const toggleSection = (sectionId) => {
        setExpandedSections((prev) => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }))
    }

    const toggleLessonComplete = (lessonId) => {
        setCompletedLessons((prev) => {
            const newSet = new Set(prev)
            if (newSet.has(lessonId)) {
                newSet.delete(lessonId)
            } else {
                newSet.add(lessonId)
            }
            return newSet
        })
    }

    const handleEditCourse = () => {
        navigate(`/edit-course/${courseId}`)
    }

    const handleDeleteCourse = () => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            // Handle delete logic
            navigate('/courses')
        }
    }

    const viewLesson = (courseId, lessonId) => {
        navigate(`/courses/${courseId}/lessons/${lessonId}`)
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

    // Calculate progress
    const totalLessons =
        course?.sections.reduce(
            (total, section) => total + section.lessons.length,
            0
        ) || 0
    const completedCount = completedLessons.size
    const progressPercentage =
        totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">
                        Loading course details...
                    </p>
                </div>
            </div>
        )
    }

    if (!course) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900">
                    Course not found
                </h2>
                <p className="mt-2 text-gray-600">
                    The requested course could not be found.
                </p>
                <button
                    onClick={() => navigate('/courses')}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Back to Courses
                </button>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header Section */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <div className="md:flex">
                    <div className="md:w-1/3">
                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full md:h-full object-cover"
                        />
                    </div>
                    <div className="md:w-2/3 p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                                    {course.title}
                                </h1>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    {course.description}
                                </p>

                                <div className="flex items-center gap-3 mb-4">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                        {course.category}
                                    </span>
                                    <span
                                        className={`px-3 py-1 text-sm rounded-full ${getDifficultyColor(
                                            course.difficulty
                                        )}`}>
                                        {course.difficulty}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        {course.sections.length} sections •{' '}
                                        {totalLessons} lessons
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={handleEditCourse}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                                    ✏️ Edit
                                </button>
                                <button
                                    onClick={handleDeleteCourse}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                                    🗑️ Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="p-6 border-t bg-gray-50">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">
                            Course Progress
                        </span>
                        <span className="text-sm font-bold text-blue-600">
                            {progressPercentage}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                        {completedCount} of {totalLessons} lessons completed
                    </div>
                </div>
            </div>

            {/* Course Content */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Course Content
                    </h2>
                    <p className="text-gray-600 mt-1">
                        Expand sections to view lessons
                    </p>
                </div>

                <div className="divide-y">
                    {course.sections.map((section) => {
                        const sectionLessons = section.lessons.length
                        const sectionCompleted = section.lessons.filter(
                            (lesson) => completedLessons.has(lesson.id)
                        ).length

                        return (
                            <div
                                key={section.id}
                                className="border-b last:border-b-0">
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg">
                                            {expandedSections[section.id]
                                                ? '📂'
                                                : '📁'}
                                        </span>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                {section.title}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                {sectionLessons} lessons •{' '}
                                                {sectionCompleted} completed
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-1">
                                            <div
                                                className="bg-green-500 h-1 rounded-full"
                                                style={{
                                                    width: `${
                                                        sectionLessons > 0
                                                            ? (sectionCompleted /
                                                                  sectionLessons) *
                                                              100
                                                            : 0
                                                    }%`
                                                }}></div>
                                        </div>
                                        <span className="text-lg text-gray-400">
                                            {expandedSections[section.id]
                                                ? '▼'
                                                : '▶'}
                                        </span>
                                    </div>
                                </button>

                                {expandedSections[section.id] && (
                                    <div className="bg-gray-50">
                                        {section.lessons.map((lesson) => (
                                            <div
                                                key={lesson.id}
                                                className="flex items-center gap-3 p-4 border-t border-gray-200">
                                                <input
                                                    type="checkbox"
                                                    checked={completedLessons.has(
                                                        lesson.id
                                                    )}
                                                    onChange={() =>
                                                        toggleLessonComplete(
                                                            lesson.id
                                                        )
                                                    }
                                                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                                />
                                                <div className="flex-1">
                                                    <button
                                                        onClick={() =>
                                                            viewLesson(
                                                                course.id,
                                                                lesson.id
                                                            )
                                                        }
                                                        className="text-left hover:text-blue-600">
                                                        <h4
                                                            className={`font-medium ${
                                                                completedLessons.has(
                                                                    lesson.id
                                                                )
                                                                    ? 'text-green-700 line-through'
                                                                    : 'text-gray-900'
                                                            }`}>
                                                            {lesson.title}
                                                        </h4>
                                                        <p className="text-sm text-gray-500">
                                                            {lesson.duration}
                                                        </p>
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        viewLesson(
                                                            course.id,
                                                            lesson.id
                                                        )
                                                    }
                                                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200">
                                                    View
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Back Button */}
            <div className="flex justify-end">
                <button
                    onClick={() => navigate(-1)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                    ← Back
                </button>
                <div>
                    <Sidebar></Sidebar>
                </div>
            </div>
        </div>
    )
}

export default CourseDetailPage
