import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import CourseCreation from './pages/CourseCreation'
import CourseList from './pages/CourseList'
import './index.css'
import CourseDetailPage from './pages/CourseDetail'
import Dashboard from './pages/DashBoard'
import LoginPage from './pages/LoginPage'
import CommentPage from './pages/Comment'
import CalendarPage from './pages/Calander'

function App() {
    return (
        <BrowserRouter>
            <NavBar />
            <div className="container mx-auto p-4">
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/comment" element={<CommentPage />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/calander" element={<CalendarPage />} />

                    <Route path="/create-course" element={<CourseCreation />} />
                    <Route path="/courses" element={<CourseList />} />
                    <Route path="/detail" element={<CourseDetailPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
