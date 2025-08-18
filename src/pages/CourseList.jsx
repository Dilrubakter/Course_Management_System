import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'
import { Trash2, Edit, Search, ArrowLeft, BookOpen } from 'lucide-react'

const CourseListPage = () => {
    const navigate = useNavigate()

    const [courses, setCourses] = useState([
        {
            id: 1,
            title: 'React Fundamentals',
            category: 'Programming',
            difficulty: 'Beginner',
            thumbnail: '/src/images/react.png',
            description: 'Learn the basics of React development'
        },
        {
            id: 2,
            title: 'Advanced JavaScript',
            category: 'Programming',
            difficulty: 'Advanced',
            thumbnail: '/src/images/Js.png',
            description: 'Master advanced JavaScript concepts'
        },
        {
            id: 3,
            title: 'Digital Marketing Basics',
            category: 'Marketing',
            difficulty: 'Beginner',
            thumbnail: '/src/images/market.png',
            description: 'Introduction to digital marketing'
        },
        {
            id: 4,
            title: 'Python Data Science',
            category: 'Data Science',
            difficulty: 'Intermediate',
            thumbnail: '/src/images/python.png',
            description: 'Data analysis with Python'
        }
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedDifficulty, setSelectedDifficulty] = useState('')
    const [sortOrder, setSortOrder] = useState('asc')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedCourses, setSelectedCourses] = useState([])
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e) =>
            setMousePosition({ x: e.clientX, y: e.clientY })
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    const coursesPerPage = 6
    const categories = [...new Set(courses.map((c) => c.category))]
    const difficulties = ['Beginner', 'Intermediate', 'Advanced']

    const filteredAndSortedCourses = useMemo(() => {
        let filtered = courses.filter((course) => {
            const matchesSearch =
                course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.category.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory =
                !selectedCategory || course.category === selectedCategory
            const matchesDifficulty =
                !selectedDifficulty || course.difficulty === selectedDifficulty
            return matchesSearch && matchesCategory && matchesDifficulty
        })
        filtered.sort((a, b) =>
            sortOrder === 'asc'
                ? a.title.localeCompare(b.title)
                : b.title.localeCompare(a.title)
        )
        return filtered
    }, [courses, searchTerm, selectedCategory, selectedDifficulty, sortOrder])

    const totalPages = Math.ceil(
        filteredAndSortedCourses.length / coursesPerPage
    )
    const startIndex = (currentPage - 1) * coursesPerPage
    const paginatedCourses = filteredAndSortedCourses.slice(
        startIndex,
        startIndex + coursesPerPage
    )

    const handleSelectCourse = (id) => {
        setSelectedCourses((prev) =>
            prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
        )
    }

    const handleDeleteSelected = () => {
        setCourses((prev) =>
            prev.filter((c) => !selectedCourses.includes(c.id))
        )
        setSelectedCourses([])
        setShowDeleteDialog(false)
    }

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner':
                return '#10B981'
            case 'Intermediate':
                return '#F59E0B'
            case 'Advanced':
                return '#EF4444'
            default:
                return '#6B7280'
        }
    }

    return (
        <div
            style={{
                padding: '0px',
                minHeight: '100vh',
                background:
                    'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
                position: 'relative',
                overflow: 'hidden',
                fontFamily: 'system-ui, sans-serif',
                color: 'white'
            }}>
            {/* Cursor follower */}
            <div
                style={{
                    position: 'fixed',
                    width: '24px',
                    height: '24px',
                    border: '2px solid #a855f7',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    mixBlendMode: 'difference',
                    transition: 'transform 0.15s ease',
                    left: mousePosition.x - 12,
                    top: mousePosition.y - 12,
                    zIndex: 9999
                }}></div>

            <div
                style={{
                    width: '100%',
                    height: '100%',
                    padding: '32px',
                    boxSizing: 'border-box',
                    margin: '0 auto'
                }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <h1
                        style={{
                            fontSize: '3.5rem',
                            fontWeight: '900',
                            background:
                                'linear-gradient(135deg, #ffffff 0%, #e879f9 50%, #06b6d4 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: '16px'
                        }}>
                        Course Management
                    </h1>
                    <p
                        style={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '18px'
                        }}>
                        Manage your learning catalog with futuristic style 🚀
                    </p>
                </div>

                {/* Filters */}
                <div
                    style={{
                        padding: '24px',
                        borderRadius: '20px',
                        backdropFilter: 'blur(20px)',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        marginBottom: '40px'
                    }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4,1fr)',
                            gap: '16px'
                        }}>
                        <div style={{ position: 'relative' }}>
                            <Search
                                style={{
                                    position: 'absolute',
                                    top: '12px',
                                    left: '12px',
                                    color: '#aaa'
                                }}
                            />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '10px 12px 10px 36px',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    background: 'rgba(255,255,255,0.05)',
                                    color: 'white'
                                }}
                            />
                        </div>
                        <select
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value)
                            }
                            style={{
                                padding: '10px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                            <option value="">All Categories</option>
                            {categories.map((c) => (
                                <option
                                    key={c}
                                    value={c}
                                    style={{ color: 'black' }}>
                                    {c}
                                </option>
                            ))}
                        </select>
                        <select
                            value={selectedDifficulty}
                            onChange={(e) =>
                                setSelectedDifficulty(e.target.value)
                            }
                            style={{
                                padding: '10px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                            <option value="">All Levels</option>
                            {difficulties.map((d) => (
                                <option
                                    key={d}
                                    value={d}
                                    style={{ color: 'black' }}>
                                    {d}
                                </option>
                            ))}
                        </select>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            style={{
                                padding: '10px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                            <option value="asc">Sort A-Z</option>
                            <option value="desc">Sort Z-A</option>
                        </select>
                    </div>
                </div>

                {/* Courses Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fit, minmax(320px,1fr))',
                        gap: '24px'
                    }}>
                    {paginatedCourses.map((course) => (
                        <div
                            key={course.id}
                            style={{
                                position: 'relative',
                                borderRadius: '20px',
                                backdropFilter: 'blur(20px)',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '20px',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}>
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '12px',
                                        objectFit: 'cover',
                                        boxShadow:
                                            '0 0 15px rgba(255,255,255,0.2)'
                                    }}
                                    onClick={() =>
                                        navigate(
                                            `/courses/${course.title.replace(
                                                /\s+/g,
                                                ''
                                            )}`
                                        )
                                    }
                                />
                                <div style={{ flex: 1 }}>
                                    <h3
                                        style={{
                                            fontSize: '20px',
                                            fontWeight: '700'
                                        }}>
                                        {course.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            color: 'rgba(255,255,255,0.7)'
                                        }}>
                                        {course.description}
                                    </p>
                                    <div
                                        style={{
                                            display: 'flex',
                                            gap: '8px',
                                            marginTop: '8px'
                                        }}>
                                        <span
                                            style={{
                                                fontSize: '12px',
                                                background: '#3b82f6',
                                                padding: '4px 8px',
                                                borderRadius: '999px'
                                            }}>
                                            {course.category}
                                        </span>
                                        <span
                                            style={{
                                                fontSize: '12px',
                                                background: getDifficultyColor(
                                                    course.difficulty
                                                ),
                                                padding: '4px 8px',
                                                borderRadius: '999px'
                                            }}>
                                            {course.difficulty}
                                        </span>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px'
                                    }}>
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/courses/edit/${course.id}`
                                            )
                                        }
                                        style={{
                                            padding: '8px',
                                            borderRadius: '12px',
                                            background: 'rgba(255,255,255,0.1)',
                                            border: '1px solid rgba(255,255,255,0.2)',
                                            color: '#06b6d4'
                                        }}>
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() =>
                                            setCourses((prev) =>
                                                prev.filter(
                                                    (c) => c.id !== course.id
                                                )
                                            )
                                        }
                                        style={{
                                            padding: '8px',
                                            borderRadius: '12px',
                                            background: 'rgba(255,255,255,0.1)',
                                            border: '1px solid rgba(255,255,255,0.2)',
                                            color: '#ef4444'
                                        }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '8px',
                            marginTop: '32px'
                        }}>
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '12px',
                                    border:
                                        currentPage === i + 1
                                            ? 'none'
                                            : '1px solid rgba(255,255,255,0.2)',
                                    background:
                                        currentPage === i + 1
                                            ? 'linear-gradient(135deg,#8b5cf6,#06b6d4)'
                                            : 'rgba(255,255,255,0.05)',
                                    color: 'white',
                                    fontWeight: '600'
                                }}>
                                {i + 1}
                            </button>
                        ))}
                    </div>
                )}

                {/* Back Button */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'end',
                        marginTop: '40px'
                    }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 20px',
                            borderRadius: '999px',
                            background:
                                'linear-gradient(135deg,#06b6d4,#8b5cf6)',
                            color: 'white',
                            fontWeight: '600',
                            boxShadow: '0 8px 25px rgba(139,92,246,0.3)'
                        }}>
                        <ArrowLeft size={16} /> Back
                    </button>
                </div>

                {/* Sidebar */}
                <Sidebar />
            </div>

            <style jsx>{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }
            `}</style>
        </div>
    )
}

export default CourseListPage
