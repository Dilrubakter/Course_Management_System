import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

export default function AdvancedJavaScriptDetail() {
    const navigate = useNavigate()
    const [completedLessons, setCompletedLessons] = useState(new Set())
    const [expandedSections, setExpandedSections] = useState({})

    // Mock data (unchanged)
    const course = {
        id: 2,
        title: 'Advanced JavaScript',
        description:
            'Master advanced JavaScript concepts including closures, prototypes, async programming, and ES6+ features.',
        thumbnail: '/src/images/Js.png',
        category: 'Programming',
        difficulty: 'Advanced',
        sections: [
            {
                id: 1,
                title: 'Closures and Scope',
                lessons: [
                    {
                        id: 1,
                        title: 'Understanding Closures',
                        duration: '20 min'
                    },
                    {
                        id: 2,
                        title: 'Scope Chain Explained',
                        duration: '15 min'
                    }
                ]
            },
            {
                id: 2,
                title: 'Prototypes and Inheritance',
                lessons: [
                    { id: 3, title: 'Prototype Basics', duration: '25 min' },
                    { id: 4, title: 'Inheritance Patterns', duration: '30 min' }
                ]
            },
            {
                id: 3,
                title: 'Async JavaScript',
                lessons: [
                    {
                        id: 5,
                        title: 'Callbacks and Promises',
                        duration: '20 min'
                    },
                    { id: 6, title: 'Async/Await', duration: '25 min' }
                ]
            }
        ]
    }

    const toggleSection = (id) =>
        setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }))

    const toggleLessonComplete = (id) => {
        setCompletedLessons((prev) => {
            const newSet = new Set(prev)
            newSet.has(id) ? newSet.delete(id) : newSet.add(id)
            return newSet
        })
    }

    const totalLessons = course.sections.reduce(
        (sum, s) => sum + s.lessons.length,
        0
    )
    const completedCount = completedLessons.size
    const progressPercentage =
        totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

    return (
        <div
            className="relative min-h-screen p-6 font-sans 
                    bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Header Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/3">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="md:w-2/3 p-6">
                            <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                {course.title}
                            </h1>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                {course.description}
                            </p>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-indigo-500/30 text-indigo-200 text-sm rounded-full">
                                    {course.category}
                                </span>
                                <span className="px-3 py-1 bg-red-500/30 text-red-200 text-sm rounded-full">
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

                    {/* Progress Bar */}
                    <div className="p-6 border-t border-white/10">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-300">
                                Course Progress
                            </span>
                            <span className="text-sm font-bold text-indigo-300">
                                {progressPercentage}%
                            </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                            <div
                                className="bg-gradient-to-r from-indigo-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                                style={{
                                    width: `${progressPercentage}%`
                                }}></div>
                        </div>
                        <div className="mt-2 text-xs text-gray-400">
                            {completedCount} of {totalLessons} lessons completed
                        </div>
                    </div>
                </div>

                {/* Sections */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl divide-y divide-white/10">
                    {course.sections.map((section) => {
                        const sectionLessons = section.lessons.length
                        const sectionCompleted = section.lessons.filter((l) =>
                            completedLessons.has(l.id)
                        ).length

                        return (
                            <div key={section.id}>
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full p-4 text-left flex items-center justify-between hover:bg-white/5 transition">
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg">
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
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-white/10 rounded-full h-1">
                                            <div
                                                className="bg-gradient-to-r from-indigo-400 to-pink-400 h-1 rounded-full"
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
                                                    className="w-5 h-5 text-indigo-500 focus:ring-pink-500 rounded"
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
