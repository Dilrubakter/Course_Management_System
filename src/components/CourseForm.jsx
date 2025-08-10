import React, { useState, useEffect } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const CourseForm = ({ course, onSave, onCancel }) => {
    const [title, setTitle] = useState(course ? course.title : '')
    const [description, setDescription] = useState(
        course ? course.description : ''
    )
    const [thumbnail, setThumbnail] = useState(course ? course.thumbnail : '')
    const [category, setCategory] = useState(
        course ? course.category : 'Programming'
    )
    const [difficulty, setDifficulty] = useState(
        course ? course.difficulty : 'Beginner'
    )

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave({ title, description, thumbnail, category, difficulty })
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    minLength="10"
                    maxLength="60"
                />
            </div>
            <div>
                <label>Description:</label>
                <ReactQuill value={description} onChange={setDescription} />
            </div>
            <div>
                <label>Course Thumbnail URL:</label>
                <input
                    type="url"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                />
            </div>
            <div>
                <label>Category:</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}>
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                </select>
            </div>
            <div>
                <label>Difficulty:</label>
                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>
            </div>
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>
                Cancel
            </button>
        </form>
    )
}

export default CourseForm
