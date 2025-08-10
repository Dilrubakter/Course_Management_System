import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { v4 as uuidv4 } from 'uuid'
import Dashboard from './DashBoard'
import Sidebar from '../dashboard/SideBar'

function CourseCreation() {
    const { id } = useParams() // Get course ID from URL for editing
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

    

    // Load course data for editing
    useEffect(() => {
        if (id) {
            const savedCourses = JSON.parse(
                localStorage.getItem('courses') || '[]'
            )
            const courseToEdit = savedCourses.find((c) => c.id === id)
            if (courseToEdit) {
                setCourse(courseToEdit)
            }
        }
    }, [id])

    // Handle basic info changes
    const handleBasicInfoChange = (e) => {
        const { name, value } = e.target
        setCourse((prev) => ({ ...prev, [name]: value }))
    }

    // Handle description change (Quill)
    const handleDescriptionChange = (value) => {
        setCourse((prev) => ({ ...prev, description: value }))
    }

    // Add a new section
    const addSection = () => {
        setCourse((prev) => ({
            ...prev,
            sections: [
                ...prev.sections,
                { id: uuidv4(), title: '', description: '', lessons: [] }
            ]
        }))
    }

    // Update section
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

    // Delete section
    const deleteSection = (sectionId) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.filter(
                (section) => section.id !== sectionId
            )
        }))
    }

    // Add a lesson to a section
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

    // Update lesson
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

    // Delete lesson
    const deleteLesson = (sectionId, lessonId) => {
        setCourse((prev) => ({
            ...prev,
            sections: prev.sections.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          lessons: section.lessons.filter(
                              (lesson) => lesson.id !== lessonId
                          )
                      }
                    : section
            )
        }))
    }

    // Form submission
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
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">
                {id ? 'Edit Course' : 'Create a New Course'}
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border p-4 rounded">
                    <h2 className="text-xl font-semibold mb-2">
                        Basic Information
                    </h2>
                    <div className="mb-4">
                        <label className="block text-sm font-medium">
                            Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={course.title}
                            onChange={handleBasicInfoChange}
                            className="w-full p-2 border rounded"
                            required
                            minLength={10}
                            maxLength={60}
                        />
                        <p className="text-sm text-gray-500">
                            {course.title.length}/60 characters
                        </p>
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium">
                            Description
                        </label>
                        <ReactQuill
                            value={course.description}
                            onChange={handleDescriptionChange}
                            className="bg-white"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium">
                            Thumbnail URL
                        </label>
                        <input
                            type="url"
                            name="thumbnail"
                            value={course.thumbnail}
                            onChange={handleBasicInfoChange}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium">
                            Category
                        </label>
                        <select
                            name="category"
                            value={course.category}
                            onChange={handleBasicInfoChange}
                            className="w-full p-2 border rounded"
                            required>
                            <option value="">Select a category</option>
                            <option value="Programming">Programming</option>
                            <option value="Design">Design</option>
                            <option value="Business">Business</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium">
                            Difficulty
                        </label>
                        <select
                            name="difficulty"
                            value={course.difficulty}
                            onChange={handleBasicInfoChange}
                            className="w-full p-2 border rounded"
                            required>
                            <option value="">Select difficulty</option>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>
                </div>
                <div className="border p-4 rounded">
                    <h2 className="text-xl font-semibold mb-2">
                        Course Content
                    </h2>
                    <button
                        type="button"
                        onClick={addSection}
                        className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
                        Add Section
                    </button>
                    {course.sections.map((section) => (
                        <div
                            key={section.id}
                            className="border p-4 mb-4 rounded">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-medium">Section</h3>
                                <button
                                    type="button"
                                    onClick={() => deleteSection(section.id)}
                                    className="text-red-500">
                                    Delete Section
                                </button>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium">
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
                                    className="w-full p-2 border rounded"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium">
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
                                    className="bg-white"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={() => addLesson(section.id)}
                                className="bg-green-500 text-white px-4 py-2 rounded mb-4">
                                Add Lesson
                            </button>
                            {section.lessons.map((lesson) => (
                                <div
                                    key={lesson.id}
                                    className="border p-4 mb-2 rounded ml-4">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-md font-medium">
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
                                            className="text-red-500">
                                            Delete Lesson
                                        </button>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium">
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
                                            className="w-full p-2 border rounded"
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium">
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
                                            className="bg-white"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded">
                    {id ? 'Update Course' : 'Save Course'}
                </button>
                <div className="flex justify-end">
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                        ← Back
                    </button>
                </div>
            </form>
            <div>
                <Sidebar></Sidebar>
            </div>
        </div>
    )
}

export default CourseCreation
