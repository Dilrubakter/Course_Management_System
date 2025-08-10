import React, { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const LessonForm = ({ lesson, onSave, onCancel }) => {
    const [title, setTitle] = useState(lesson ? lesson.title : '')
    const [description, setDescription] = useState(
        lesson ? lesson.description : ''
    )
    const [content, setContent] = useState(lesson ? lesson.content : '')

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave({ title, description, content })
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
                />
            </div>
            <div>
                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
            <div>
                <label>Content:</label>
                <ReactQuill value={content} onChange={setContent} />
            </div>
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>
                Cancel
            </button>
        </form>
    )
}

export default LessonForm
