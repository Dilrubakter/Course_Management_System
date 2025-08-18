import { Link } from 'react-router-dom'
import {
    LogOutIcon,
    List,
    Calendar,
    MessageSquare,
    PlusIcon
} from 'lucide-react'

const Sidebar = () => {
    return (
        <div className="fixed left-2 top-12 text-white flex flex-col justify-between shadow-2xl">
            {/* Logo */}
            <Link to="/dashboard">
                <div
                    className="h-12 w-12 rounded-xl grid place-items-center shadow-md transition-transform hover:scale-110"
                    style={{
                        background:
                            'conic-gradient(from 180deg at 50% 50%, #06b6d4, #8b5cf6, #f472b6, #06b6d4)'
                    }}>
                    <img
                        src="/src/images/icon.png"
                        alt="Logo"
                        className="w-7 h-7 object-contain drop-shadow"
                    />
                </div>
            </Link>

            {/* Navigation Icons */}
            <div className="flex flex-col gap-8 mt-6">
                <Link to="/create-course">
                    <button
                        title="Create Course"
                        className="p-3 text-white hover:bg-white/10 rounded-lg transition-all">
                        <PlusIcon className="w-6 h-6" />
                    </button>
                </Link>

                <Link to="/courses">
                    <button
                        title="Course List"
                        className="p-3 text-white hover:bg-white/10 rounded-lg transition-all">
                        <List className="w-6 h-6" />
                    </button>
                </Link>

                <Link to="/calander">
                    <button
                        title="Calendar"
                        className="p-3 text-white hover:bg-white/10 rounded-lg transition-all">
                        <Calendar className="w-6 h-6" />
                    </button>
                </Link>

                <Link to="/comment">
                    <button
                        title="Comments"
                        className="p-3 text-white hover:bg-white/10 rounded-lg transition-all">
                        <MessageSquare className="w-6 h-6" />
                    </button>
                </Link>

                <Link to="/login">
                    <button
                        title="Logout"
                        className="p-3 text-white hover:bg-white/10 rounded-lg transition-all">
                        <LogOutIcon className="w-6 h-6" />
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default Sidebar
