import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import CourseCreation from './pages/CourseCreation'
import CourseList from './pages/CourseList'
import './index.css'
import Dashboard from './pages/DashBoard'
import LoginPage from './pages/LoginPage'
import CommentPage from './pages/Comment'
import CalendarPage from './pages/Calander'
import CourseDetailPage from './pages/ReactFundamental'
import AdvancedJavaScriptDetail from './pages/AdvancedJavaScriptDetail'
import DigitalMarketingBasicsDetail from './pages/DigitalMarketingBasicsDetail'
import PythonDataScienceDetail from './pages/PythonDataScience'
import CourseEditPage from './pages/CourseEditPage'
import RegisterPage from './pages/RegisterPage'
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
                    <Route path="/register" element={<RegisterPage />} />
                    <Route
                        path="/courses/AdvancedJavaScript"
                        element={<AdvancedJavaScriptDetail />}
                    />
                    <Route
                        path="/courses/DigitalMarketingBasics"
                        element={<DigitalMarketingBasicsDetail />}
                    />
                    <Route
                        path="/courses/PythonDataScience"
                        element={<PythonDataScienceDetail />}
                    />
                    <Route
                        path="/courses/ReactFundamentals"
                        element={<CourseDetailPage />}
                    />
                    <Route
                        path="/courses/edit/:courseId"
                        element={<CourseEditPage />}
                    />
                    <Route path="/create-course" element={<CourseCreation />} />
                    <Route path="/courses" element={<CourseList />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
