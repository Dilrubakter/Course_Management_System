import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { v4 as uuidv4 } from 'uuid'
import Sidebar from '../dashboard/SideBar'

function CourseCreation() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [course, setCourse] = useState({
        id: id || uuidv4(),
        title: '',
        description: '',
        thumbnail: '',
        category: '',
        difficulty: '',
        sections: []
    })

    useEffect(() => {
        if (id) {
            const savedCourses = JSON.parse(
                localStorage.getItem('courses') || '[]'
            )
            const courseToEdit = savedCourses.find((c) => c.id === id)
            if (courseToEdit) setCourse(courseToEdit)
        }
    }, [id])

    const handleBasicInfoChange = (e) => {
        const { name, value } = e.target
        setCourse((prev) => ({ ...prev, [name]: value }))
    }

    const handleDescriptionChange = (value) =>
        setCourse((prev) => ({ ...prev, description: value }))

    const addSection = () => {
        setCourse((prev) => ({
            ...prev,
            sections: [
                ...prev.sections,
                { id: uuidv4(), title: '', description: '', lessons: [] }
            ]
        }))
    }

    const updateSection = (sectionId, field, value) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.map((section) =>
                section.id === sectionId
                    ? { ...section, [field]: value }
                    : section
            )
        }))
    }

    const deleteSection = (sectionId) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.filter((s) => s.id !== sectionId)
        }))
    }

    const addLesson = (sectionId) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          lessons: [
                              ...section.lessons,
                              { id: uuidv4(), title: '', content: '' }
                          ]
                      }
                    : section
            )
        }))
    }

    const updateLesson = (sectionId, lessonId, field, value) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          lessons: section.lessons.map((lesson) =>
                              lesson.id === lessonId
                                  ? { ...lesson, [field]: value }
                                  : lesson
                          )
                      }
                    : section
            )
        }))
    }

    const deleteLesson = (sectionId, lessonId) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          lessons: section.lessons.filter(
                              (l) => l.id !== lessonId
                          )
                      }
                    : section
            )
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (course.title.length < 10 || course.title.length > 60) {
            alert('Title must be between 10 and 60 characters.')
            return
        }
        const savedCourses = JSON.parse(localStorage.getItem('courses') || '[]')
        const updatedCourses = id
            ? savedCourses.map((c) => (c.id === id ? course : c))
            : [...savedCourses, course]
        localStorage.setItem('courses', JSON.stringify(updatedCourses))
        navigate('/courses')
    }

    return (
        <div
            className="relative min-h-screen p-6 font-sans overflow-y-auto 
                    bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]">
            <div className="relative max-w-5xl mx-auto p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
                <h1
                    className="text-center text-4xl font-extrabold mb-8 
                       bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {id ? 'Edit Course' : 'Create a New Course'}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow">
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Basic Information
                        </h2>

                        {/* Title */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={course.title}
                                onChange={handleBasicInfoChange}
                                className="mt-1 w-full p-3 rounded-xl"
                                required
                                minLength={10}
                                maxLength={60}
                            />
                            <p className="text-sm text-gray-400">
                                {course.title.length}/60 characters
                            </p>
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300">
                                Description
                            </label>
                            <ReactQuill
                                value={course.description}
                                onChange={handleDescriptionChange}
                                className="bg-gray-900/60 text-white rounded-xl"
                            />
                        </div>

                        {/* Thumbnail */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300">
                                Thumbnail URL
                            </label>
                            <input
                                type="url"
                                name="thumbnail"
                                value={course.thumbnail}
                                onChange={handleBasicInfoChange}
                                className="mt-1 w-full p-3 rounded-xl"
                            />
                        </div>

                        {/* Category */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300">
                                Category
                            </label>
                            <select
                                name="category"
                                value={course.category}
                                onChange={handleBasicInfoChange}
                                className="mt-1 w-full p-3 rounded-xl"
                                required>
                                <option value="">Select a category</option>
                                <option value="Programming">Programming</option>
                                <option value="Design">Design</option>
                                <option value="Business">Business</option>
                            </select>
                        </div>

                        {/* Difficulty */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300">
                                Difficulty
                            </label>
                            <select
                                name="difficulty"
                                value={course.difficulty}
                                onChange={handleBasicInfoChange}
                                className="mt-1 w-full p-3 rounded-xl"
                                required>
                                <option value="">Select difficulty</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">
                                    Intermediate
                                </option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                    </div>

                    {/* Sections */}
                    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow">
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Course Content
                        </h2>
                        <button
                            type="button"
                            onClick={addSection}
                            className="mb-6 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow hover:scale-105 transition">
                            + Add Section
                        </button>

                        {course.sections.map((section) => (
                            <div
                                key={section.id}
                                className="p-6 mb-6 rounded-2xl bg-white/5 border border-white/10">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold text-white">
                                        Section
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            deleteSection(section.id)
                                        }
                                        className="text-red-400 hover:text-red-500">
                                        Delete Section
                                    </button>
                                </div>

                                {/* Section Title */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-300">
                                        Section Title
                                    </label>
                                    <input
                                        type="text"
                                        value={section.title}
                                        onChange={(e) =>
                                            updateSection(
                                                section.id,
                                                'title',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 w-full p-3 rounded-xl"
                                    />
                                </div>

                                {/* Section Description */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-300">
                                        Section Description
                                    </label>
                                    <ReactQuill
                                        value={section.description}
                                        onChange={(value) =>
                                            updateSection(
                                                section.id,
                                                'description',
                                                value
                                            )
                                        }
                                        className="bg-gray-900/60 text-white rounded-xl"
                                    />
                                </div>

                                {/* Add Lesson */}
                                <button
                                    type="button"
                                    onClick={() => addLesson(section.id)}
                                    className="mb-4 px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow hover:scale-105 transition">
                                    + Add Lesson
                                </button>

                                {section.lessons.map((lesson) => (
                                    <div
                                        key={lesson.id}
                                        className="ml-4 p-4 mb-4 rounded-xl bg-white/5 border border-white/10">
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className="text-md font-semibold text-white">
                                                Lesson
                                            </h4>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteLesson(
                                                        section.id,
                                                        lesson.id
                                                    )
                                                }
                                                className="text-red-400 hover:text-red-500">
                                                Delete Lesson
                                            </button>
                                        </div>

                                        {/* Lesson Title */}
                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Lesson Title
                                            </label>
                                            <input
                                                type="text"
                                                value={lesson.title}
                                                onChange={(e) =>
                                                    updateLesson(
                                                        section.id,
                                                        lesson.id,
                                                        'title',
                                                        e.target.value
                                                    )
                                                }
                                                className="mt-1 w-full p-3 rounded-xl"
                                            />
                                        </div>

                                        {/* Lesson Content */}
                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Lesson Content
                                            </label>
                                            <ReactQuill
                                                value={lesson.content}
                                                onChange={(value) =>
                                                    updateLesson(
                                                        section.id,
                                                        lesson.id,
                                                        'content',
                                                        value
                                                    )
                                                }
                                                className="bg-gray-900/60 text-white rounded-xl"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between">
                        <button
                            type="submit"
                            className="px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:scale-105 transition">
                            {id ? 'Update Course' : 'Save Course'}
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="px-6 py-2 rounded-xl border border-white/20 text-gray-200 hover:bg-white/10 transition">
                            ← Back
                        </button>
                    </div>
                </form>

                <div className="mt-8">
                    <Sidebar />
                </div>
            </div>
        </div>
    )
}

export default CourseCreation
