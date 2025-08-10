import React from 'react'
import { Link } from 'react-router-dom'
import {
    Grid3X3,
    FileText,
    Calendar,
    MessageSquare,
    Settings,
    BookOpen,
    PlusIcon
} from 'lucide-react'

const Sidebar = () => {
    return (
        <div className="fixed left-0 top-0 h-full w-16 bg-gray-800 flex flex-col items-center py-6 gap-6 z-50">
            {/* Logo */}
            <Link to="/dashboard">
                <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                        src="/src/images/icon.png" // or "https://example.com/logo.png"
                        alt="Logo"
                        className="w-full h-full object-contain"
                    />
                </div>
            </Link>

            {/* Navigation Icons */}
            <div className="flex flex-col gap-10 mt-4">
                <Link to="/courses">
                    <button
                        title="Course List"
                        className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                        <Grid3X3 className="w-5 h-5" />
                    </button>
                </Link>
                <Link to="/detail">
                    <button
                        title="Course Details"
                        className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                        <BookOpen className="w-5 h-5" />
                    </button>
                </Link>
                <Link to="/create-course">
                    <button
                        title="Create Course"
                        className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                        <FileText className="w-5 h-5" />
                    </button>
                </Link>
                <Link to="/calander">
                    <button
                        title="Calendar"
                        className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                        <Calendar className="w-5 h-5" />
                    </button>
                </Link>
                <Link to="/comment">
                    <button
                        title="Comment"
                        className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                        <MessageSquare className="w-5 h-5" />
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default Sidebar
