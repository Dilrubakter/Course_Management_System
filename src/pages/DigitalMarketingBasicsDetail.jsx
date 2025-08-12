import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

export default function DigitalMarketingBasicsDetail() {
    const navigate = useNavigate()
    const [completedLessons, setCompletedLessons] = useState(new Set())
    const [expandedSections, setExpandedSections] = useState({})

    // Mock course data for Digital Marketing Basics
    const course = {
        id: 3,
        title: 'Digital Marketing Basics',
        description:
            'Learn the fundamentals of digital marketing, including SEO, social media marketing, email campaigns, and analytics.',
        thumbnail: '/src/images/market.png',
        category: 'Marketing',
        difficulty: 'Beginner',
        sections: [
            {
                id: 1,
                title: 'Introduction to Digital Marketing',
                lessons: [
                    {
                        id: 1,
                        title: 'What is Digital Marketing?',
                        duration: '15 min',
                        content: `<h2>Digital Marketing Overview</h2><p>Understand the core concepts of digital marketing and its importance...</p>`
                    },
                    {
                        id: 2,
                        title: 'Key Channels and Strategies',
                        duration: '20 min',
                        content: `<h2>Marketing Channels</h2><p>Explore various digital marketing channels like SEO, PPC, and social media...</p>`
                    }
                ]
            },
            {
                id: 2,
                title: 'Search Engine Optimization (SEO)',
                lessons: [
                    {
                        id: 3,
                        title: 'SEO Fundamentals',
                        duration: '25 min',
                        content: `<h2>SEO Basics</h2><p>Learn how to optimize websites for search engines...</p>`
                    },
                    {
                        id: 4,
                        title: 'Keyword Research',
                        duration: '20 min',
                        content: `<h2>Keyword Research</h2><p>Discover how to find and use keywords effectively...</p>`
                    }
                ]
            },
            {
                id: 3,
                title: 'Social Media Marketing',
                lessons: [
                    {
                        id: 5,
                        title: 'Social Media Platforms',
                        duration: '20 min',
                        content: `<h2>Social Media</h2><p>Understand key platforms like Facebook, Instagram, and LinkedIn...</p>`
                    },
                    {
                        id: 6,
                        title: 'Creating Engaging Content',
                        duration: '25 min',
                        content: `<h2>Content Creation</h2><p>Learn strategies for creating compelling social media content...</p>`
                    }
                ]
            }
        ]
    }

    // Toggle expanded section
    const toggleSection = (sectionId) => {
        setExpandedSections((prev) => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }))
    }

    // Toggle lesson completion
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

    // Calculate progress
    const totalLessons =
        course.sections.reduce((sum, sec) => sum + sec.lessons.length, 0) || 0
    const completedCount = completedLessons.size
    const progressPercentage =
        totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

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
        <div className="max-w-4xl mx-auto space-y-8 p-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow border overflow-hidden">
                <div className="md:flex">
                    <div className="md:w-1/3">
                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full md:h-full object-cover"
                        />
                    </div>
                    <div className="md:w-2/3 p-6">
                        <h1 className="text-3xl font-bold mb-3">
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
                        <button
                            onClick={() => navigate(-1)}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            ← Back
                        </button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="p-6 border-t bg-gray-50">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">
                            Course Progress
                        </span>
                        <span className="text-sm font-bold text-red-600">
                            {progressPercentage}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                        {completedCount} of {totalLessons} lessons completed
                    </div>
                </div>
            </div>

            {/* Sections and lessons */}
            <div className="bg-white rounded-lg shadow border divide-y">
                {course.sections.map((section) => {
                    const sectionLessons = section.lessons.length
                    const sectionCompleted = section.lessons.filter((l) =>
                        completedLessons.has(l.id)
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
                                            className="bg-red-500 h-1 rounded-full"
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
                                                className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                                            />
                                            <div className="flex-1">
                                                <h4
                                                    className={`font-medium ${
                                                        completedLessons.has(
                                                            lesson.id
                                                        )
                                                            ? 'text-red-700 line-through'
                                                            : 'text-gray-900'
                                                    }`}>
                                                    {lesson.title}
                                                </h4>
                                                <p className="text-sm text-gray-500">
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
            <div>
                <Sidebar />
            </div>
        </div>
    )
}
