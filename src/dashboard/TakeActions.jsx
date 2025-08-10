// src/components/dashboard/TakeActions.js
import React from 'react'
import { useNavigate } from 'react-router-dom'

const TakeActions = () => {
    const navigate = useNavigate()

    const handleCreateCourse = () => {
        navigate('/create-course')
    }

    return (
        <div className="p-4 bg-white rounded-2xl shadow-md text-center">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800" >
                Take Actions
            </h2>
            <button
                onClick={handleCreateCourse}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-xl transition duration-300">
                Create New Course
            </button>
        </div>
    )
}

export default React.memo(TakeActions)
