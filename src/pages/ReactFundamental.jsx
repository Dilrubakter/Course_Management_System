import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const CourseDetailPage = ({ courses }) => {
    const { courseId } = useParams()
    const navigate = useNavigate()

    const [course, setCourse] = useState(null)
    const [expandedSections, setExpandedSections] = useState({})
    const [completedLessons, setCompletedLessons] = useState(new Set())
    const [loading, setLoading] = useState(true)

    // Fetch mock data
    useEffect(() => {
        setTimeout(() => {
            const mockCourse = {
                id: parseInt(courseId),
                title: 'React Fundamentals',
                description:
                    'Learn the basics of React development including components, state management, and modern React patterns.',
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
                                duration: '10 min'
                            },
                            {
                                id: 2,
                                title: 'Setting up Environment',
                                duration: '15 min'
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
                                duration: '20 min'
                            },
                            {
                                id: 4,
                                title: 'Props and State',
                                duration: '25 min'
                            }
                        ]
                    }
                ]
            }

            setCourse(mockCourse)
            setLoading(false)

            const savedProgress = localStorage.getItem(
                `course-${courseId}-progress`
            )
            if (savedProgress) {
                setCompletedLessons(new Set(JSON.parse(savedProgress)))
            }
        }, 1000)
    }, [courseId])

    useEffect(() => {
        if (completedLessons.size > 0) {
            localStorage.setItem(
                `course-${courseId}-progress`,
                JSON.stringify([...completedLessons])
            )
        }
    }, [completedLessons, courseId])

    const toggleSection = (id) =>
        setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }))

    const toggleLessonComplete = (id) => {
        setCompletedLessons((prev) => {
            const newSet = new Set(prev)
            newSet.has(id) ? newSet.delete(id) : newSet.add(id)
            return newSet
        })
    }

    const totalLessons =
        course?.sections.reduce((sum, sec) => sum + sec.lessons.length, 0) || 0
    const completedCount = completedLessons.size
    const progressPercentage =
        totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

    // Difficulty colors
    const getGradient = (difficulty) => {
        switch (difficulty) {
            case 'Beginner':
                return 'from-green-400 to-emerald-500'
            case 'Intermediate':
                return 'from-yellow-400 to-orange-500'
            case 'Advanced':
                return 'from-red-500 to-pink-500'
            default:
                return 'from-gray-400 to-gray-600'
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                <p className="ml-4">Loading course details...</p>
            </div>
        )
    }

    if (!course) {
        return (
            <div className="text-center text-white py-20">
                <h2 className="text-3xl font-bold">Course not found</h2>
                <button
                    onClick={() => navigate('/courses')}
                    className="mt-4 px-6 py-2 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:scale-105 transition">
                    Back to Courses
                </button>
            </div>
        )
    }

    return (
        <div
            className="min-h-screen p-6 
                    bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Header */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/3">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="md:w-2/3 p-6">
                            <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                                {course.title}
                            </h1>
                            <p className="text-gray-300 mb-4">
                                {course.description}
                            </p>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-blue-500/30 text-blue-200 text-sm rounded-full">
                                    {course.category}
                                </span>
                                <span
                                    className={`px-3 py-1 text-sm rounded-full bg-gradient-to-r ${getGradient(
                                        course.difficulty
                                    )} text-white`}>
                                    {course.difficulty}
                                </span>
                                <span className="text-sm text-gray-400">
                                    {course.sections.length} sections •{' '}
                                    {totalLessons} lessons
                                </span>
                            </div>
                            <button
                                onClick={() => navigate(-1)}
                                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow hover:scale-105 transition">
                                ← Back
                            </button>
                        </div>
                    </div>

                    {/* Progress */}
                    <div className="p-6 border-t border-white/10">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-300">
                                Course Progress
                            </span>
                            <span className="text-sm font-bold text-indigo-300">
                                {progressPercentage}%
                            </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                            <div
                                className={`bg-gradient-to-r ${getGradient(
                                    course.difficulty
                                )} h-2 rounded-full transition-all duration-300`}
                                style={{
                                    width: `${progressPercentage}%`
                                }}></div>
                        </div>
                        <p className="mt-2 text-xs text-gray-400">
                            {completedCount} of {totalLessons} lessons completed
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl">
                    {course.sections.map((section) => {
                        const sectionLessons = section.lessons.length
                        const sectionCompleted = section.lessons.filter((l) =>
                            completedLessons.has(l.id)
                        ).length

                        return (
                            <div key={section.id}>
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full p-4 flex justify-between items-center hover:bg-white/5 transition">
                                    <div className="flex items-center gap-3">
                                        <span>
                                            {expandedSections[section.id]
                                                ? '📂'
                                                : '📁'}
                                        </span>
                                        <div>
                                            <h3 className="font-semibold text-white">
                                                {section.title}
                                            </h3>
                                            <p className="text-sm text-gray-400">
                                                {sectionLessons} lessons •{' '}
                                                {sectionCompleted} completed
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-gray-400">
                                        {expandedSections[section.id]
                                            ? '▼'
                                            : '▶'}
                                    </span>
                                </button>

                                {expandedSections[section.id] && (
                                    <div className="bg-white/5">
                                        {section.lessons.map((lesson) => (
                                            <div
                                                key={lesson.id}
                                                className="flex items-center gap-3 p-4 border-t border-white/10">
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
                                                    className="w-5 h-5 text-sky-400 focus:ring-blue-500 rounded"
                                                />
                                                <div className="flex-1">
                                                    <h4
                                                        className={`font-medium ${
                                                            completedLessons.has(
                                                                lesson.id
                                                            )
                                                                ? 'text-gray-400 line-through'
                                                                : 'text-white'
                                                        }`}>
                                                        {lesson.title}
                                                    </h4>
                                                    <p className="text-sm text-gray-400">
                                                        {lesson.duration}
                                                    </p>
                                                </div>
                                                <button className="px-3 py-1 text-sm bg-sky-500/20 text-sky-300 rounded-full hover:bg-sky-500/30">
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

                <Sidebar />
            </div>
        </div>
    )
}

export default CourseDetailPage
