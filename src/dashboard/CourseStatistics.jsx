import React, { useState, useEffect } from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area
} from 'recharts'
import {
    Book,
    Users,
    CheckCircle,
    Clock,
    AlertCircle,
    TrendingUp,
    Star,
    Target,
    Zap,
    Award,
    Activity,
    BarChart3
} from 'lucide-react'

const CourseStatistics = () => {
    const [animationDelay, setAnimationDelay] = useState(0)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const timer = setTimeout(() => setAnimationDelay(1), 100)
        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    // Enhanced sample data
    const courseData = {
        totalCourses: 156,
        categoriesData: [
            {
                name: 'Programming',
                count: 45,
                color: '#6366F1',
                gradient: 'from-indigo-400 to-purple-600',
                emoji: '💻'
            },
            {
                name: 'Design',
                count: 32,
                color: '#10B981',
                gradient: 'from-emerald-400 to-teal-600',
                emoji: '🎨'
            },
            {
                name: 'Marketing',
                count: 28,
                color: '#F59E0B',
                gradient: 'from-amber-400 to-orange-600',
                emoji: '📈'
            },
            {
                name: 'Business',
                count: 24,
                color: '#EF4444',
                gradient: 'from-red-400 to-pink-600',
                emoji: '📊'
            },
            {
                name: 'Data Science',
                count: 18,
                color: '#8B5CF6',
                gradient: 'from-violet-400 to-purple-600',
                emoji: '🧮'
            },
            {
                name: 'Photography',
                count: 9,
                color: '#EC4899',
                gradient: 'from-pink-400 to-rose-600',
                emoji: '📸'
            }
        ],
        completionData: [
            {
                status: 'Completed',
                count: 89,
                percentage: 57,
                color: '#10B981',
                emoji: '✅'
            },
            {
                status: 'In Progress',
                count: 45,
                percentage: 29,
                color: '#F59E0B',
                emoji: '⏳'
            },
            {
                status: 'Not Started',
                count: 22,
                percentage: 14,
                color: '#EF4444',
                emoji: '🎯'
            }
        ],
        trendData: [
            { month: 'Jan', completed: 12, enrolled: 20 },
            { month: 'Feb', completed: 19, enrolled: 32 },
            { month: 'Mar', completed: 25, enrolled: 28 },
            { month: 'Apr', completed: 33, enrolled: 35 },
            { month: 'May', completed: 28, enrolled: 30 },
            { month: 'Jun', completed: 35, enrolled: 42 }
        ]
    }

    const StatCard = ({
        icon: Icon,
        title,
        value,
        subtitle,
        color = 'blue',
        gradient,
        index,
        trend
    }) => {
        return (
            <div
                style={{
                    position: 'relative',
                    transform: animationDelay
                        ? 'translateY(0)'
                        : 'translateY(16px)',
                    opacity: animationDelay ? 1 : 0,
                    transition: `all 0.5s ease-out ${index * 100}ms`,
                    cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-4px) scale(1.02)'
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1)'
                }}>
                {/* Glassmorphism background */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                    }}></div>

                {/* Gradient overlay */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: `linear-gradient(135deg, ${color}20, transparent)`,
                        borderRadius: '20px',
                        opacity: 0.3
                    }}></div>

                {/* Content */}
                <div
                    style={{
                        position: 'relative',
                        padding: '24px',
                        height: '100%'
                    }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            marginBottom: '16px'
                        }}>
                        <div style={{ flex: 1 }}>
                            <p
                                style={{
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    marginBottom: '4px'
                                }}>
                                {title}
                            </p>
                            <p
                                style={{
                                    fontSize: '32px',
                                    fontWeight: '900',
                                    color: 'white',
                                    marginBottom: '4px'
                                }}>
                                {value}
                            </p>
                            {subtitle && (
                                <p
                                    style={{
                                        fontSize: '14px',
                                        color: 'rgba(255, 255, 255, 0.6)'
                                    }}>
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        {/* Animated icon */}
                        <div
                            style={{
                                position: 'relative',
                                padding: '12px',
                                borderRadius: '16px',
                                background: `linear-gradient(135deg, ${color}, ${color}dd)`,
                                boxShadow: `0 8px 25px ${color}40`,
                                transition: 'all 0.3s ease'
                            }}>
                            <Icon
                                style={{
                                    width: '28px',
                                    height: '28px',
                                    color: 'white'
                                }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    borderRadius: '16px',
                                    background: 'rgba(255, 255, 255, 0.2)',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}></div>
                        </div>
                    </div>

                    {/* Trend indicator */}
                    {trend && (
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: '12px'
                            }}>
                            <TrendingUp
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    color: '#10b981',
                                    marginRight: '4px'
                                }}
                            />
                            <span
                                style={{ color: '#34d399', fontWeight: '600' }}>
                                +{trend}%
                            </span>
                            <span
                                style={{
                                    color: 'rgba(255, 255, 255, 0.5)',
                                    marginLeft: '4px'
                                }}>
                                vs last month
                            </span>
                        </div>
                    )}
                </div>

                {/* Hover glow effect */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '20px',
                        background: `linear-gradient(135deg, ${color}40, transparent)`,
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        filter: 'blur(10px)',
                        transform: 'scale(1.05)',
                        zIndex: -1
                    }}></div>
            </div>
        )
    }

    const ModernChart = ({ children, title, icon: Icon }) => (
        <div style={{ position: 'relative' }}>
            {/* Glassmorphism background */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                }}></div>

            {/* Grid pattern overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                    linear-gradient(rgba(6, 214, 160, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(6, 214, 160, 0.1) 1px, transparent 1px)
                `,
                    backgroundSize: '20px 20px',
                    opacity: 0.3,
                    borderRadius: '24px'
                }}></div>

            {/* Content */}
            <div style={{ position: 'relative', padding: '32px' }}>
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '24px'
                    }}>
                    <div
                        style={{
                            padding: '12px',
                            borderRadius: '12px',
                            background:
                                'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                            marginRight: '12px',
                            boxShadow: '0 8px 25px rgba(139, 92, 246, 0.3)'
                        }}>
                        <Icon
                            style={{
                                width: '20px',
                                height: '20px',
                                color: 'white'
                            }}
                        />
                    </div>
                    <h2
                        style={{
                            fontSize: '20px',
                            fontWeight: '700',
                            color: 'white',
                            margin: 0
                        }}>
                        {title}
                    </h2>
                </div>
                {children}
            </div>
        </div>
    )

    return (
        <div
            style={{
                minHeight: '100vh',
                background:
                    'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
                position: 'relative',
                overflow: 'hidden',
                fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
            {/* Animated background elements */}
            <div
                style={{
                    position: 'absolute',
                    top: '5%',
                    left: '5%',
                    width: '300px',
                    height: '300px',
                    background:
                        'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0.1) 50%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    animation: 'float 6s ease-in-out infinite'
                }}></div>

            <div
                style={{
                    position: 'absolute',
                    top: '30%',
                    right: '5%',
                    width: '250px',
                    height: '250px',
                    background:
                        'radial-gradient(circle, rgba(6, 214, 160, 0.3) 0%, rgba(6, 214, 160, 0.1) 50%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    animation: 'float 8s ease-in-out infinite reverse'
                }}></div>

            <div
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '30%',
                    width: '200px',
                    height: '200px',
                    background:
                        'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(236, 72, 153, 0.1) 50%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    animation: 'float 10s ease-in-out infinite'
                }}></div>

            {/* Cursor follower */}
            <div
                style={{
                    position: 'fixed',
                    width: '24px',
                    height: '24px',
                    border: '2px solid #a855f7',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    mixBlendMode: 'difference',
                    transition: 'transform 0.15s ease',
                    left: mousePosition.x - 12,
                    top: mousePosition.y - 12
                }}></div>

            <div
                style={{
                    padding: '32px',
                    maxWidth: '1280px',
                    margin: '0 auto',
                    position: 'relative',
                    zIndex: 10
                }}>
                {/* Ultra Modern Header */}
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <h1
                        style={{
                            fontSize: '4rem',
                            fontWeight: '900',
                            background:
                                'linear-gradient(135deg, #ffffff 0%, #e879f9 50%, #06b6d4 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: '16px',
                            lineHeight: '1.1'
                        }}>
                        Course Analytics
                    </h1>
                    <p
                        style={{
                            fontSize: '20px',
                            color: 'rgba(255, 255, 255, 0.7)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}>
                        Comprehensive insights into learning progress and
                        performance metrics
                    </p>
                </div>

                {/* Enhanced Summary Cards */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '32px',
                        marginBottom: '48px'
                    }}>
                    <StatCard
                        icon={Book}
                        title="Total Courses"
                        value={courseData.totalCourses}
                        subtitle="Available for learning"
                        color="#6366f1"
                        index={0}
                        trend={12}
                    />
                    <StatCard
                        icon={CheckCircle}
                        title="Completed"
                        value={courseData.completionData[0].count}
                        subtitle={`${courseData.completionData[0].percentage}% success rate`}
                        color="#10b981"
                        index={1}
                        trend={8}
                    />
                    <StatCard
                        icon={Clock}
                        title="In Progress"
                        value={courseData.completionData[1].count}
                        subtitle="Active learners"
                        color="#f59e0b"
                        index={2}
                        trend={15}
                    />
                    <StatCard
                        icon={Target}
                        title="Enrollment Rate"
                        value="86%"
                        subtitle="This quarter"
                        color="#8b5cf6"
                        index={3}
                        trend={5}
                    />
                </div>

                {/* Modern Charts Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr',
                        gap: '32px',
                        marginBottom: '32px'
                    }}>
                    {/* Enhanced Category Chart */}
                    <ModernChart
                        title="Neural Course Distribution"
                        icon={BarChart3}>
                        <div style={{ height: '400px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={courseData.categoriesData}
                                    margin={{
                                        top: 20,
                                        right: 30,
                                        left: 20,
                                        bottom: 60
                                    }}>
                                    <defs>
                                        {courseData.categoriesData.map(
                                            (entry, index) => (
                                                <linearGradient
                                                    key={index}
                                                    id={`gradient-${index}`}
                                                    x1="0"
                                                    y1="0"
                                                    x2="0"
                                                    y2="1">
                                                    <stop
                                                        offset="0%"
                                                        stopColor={entry.color}
                                                        stopOpacity={0.9}
                                                    />
                                                    <stop
                                                        offset="100%"
                                                        stopColor={entry.color}
                                                        stopOpacity={0.4}
                                                    />
                                                </linearGradient>
                                            )
                                        )}
                                    </defs>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.1)"
                                    />
                                    <XAxis
                                        dataKey="name"
                                        angle={-45}
                                        textAnchor="end"
                                        height={80}
                                        fontSize={12}
                                        stroke="rgba(255,255,255,0.7)"
                                    />
                                    <YAxis stroke="rgba(255,255,255,0.7)" />
                                    <Tooltip
                                        formatter={(value) => [
                                            value,
                                            'Courses'
                                        ]}
                                        contentStyle={{
                                            backgroundColor:
                                                'rgba(0, 0, 0, 0.8)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '12px',
                                            boxShadow:
                                                '0 8px 32px rgba(0, 0, 0, 0.5)',
                                            color: 'white'
                                        }}
                                        labelStyle={{
                                            color: 'white',
                                            fontWeight: '600'
                                        }}
                                    />
                                    <Bar
                                        dataKey="count"
                                        radius={[8, 8, 0, 0]}
                                        stroke="none">
                                        {courseData.categoriesData.map(
                                            (entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={`url(#gradient-${index})`}
                                                />
                                            )
                                        )}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </ModernChart>

                    {/* Modern Completion Donut */}
                    <ModernChart title="Completion Matrix" icon={CheckCircle}>
                        <div
                            style={{
                                height: '400px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                            <ResponsiveContainer width="100%" height="70%">
                                <PieChart>
                                    <defs>
                                        <linearGradient
                                            id="completed"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1">
                                            <stop
                                                offset="0%"
                                                stopColor="#10B981"
                                                stopOpacity={0.9}
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#059669"
                                                stopOpacity={1}
                                            />
                                        </linearGradient>
                                        <linearGradient
                                            id="progress"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1">
                                            <stop
                                                offset="0%"
                                                stopColor="#F59E0B"
                                                stopOpacity={0.9}
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#D97706"
                                                stopOpacity={1}
                                            />
                                        </linearGradient>
                                        <linearGradient
                                            id="notStarted"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1">
                                            <stop
                                                offset="0%"
                                                stopColor="#EF4444"
                                                stopOpacity={0.9}
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#DC2626"
                                                stopOpacity={1}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <Pie
                                        data={courseData.completionData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={45}
                                        outerRadius={85}
                                        paddingAngle={3}
                                        dataKey="count"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth={2}
                                        nameKey="status">
                                        <Cell fill="url(#completed)" />
                                        <Cell fill="url(#progress)" />
                                        <Cell fill="url(#notStarted)" />
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => [
                                            value,
                                            'Courses'
                                        ]}
                                        contentStyle={{
                                            backgroundColor:
                                                'rgba(0, 0, 0, 0.8)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '12px',
                                            color: 'white'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>

                            {/* Modern Legend */}
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px',
                                    width: '100%'
                                }}>
                                {courseData.completionData.map(
                                    (item, index) => (
                                        <div
                                            key={index}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '8px 12px',
                                                borderRadius: '8px',
                                                backgroundColor:
                                                    'rgba(255, 255, 255, 0.05)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.1)'
                                            }}>
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center'
                                                }}>
                                                <div
                                                    style={{
                                                        width: '12px',
                                                        height: '12px',
                                                        borderRadius: '50%',
                                                        backgroundColor:
                                                            item.color,
                                                        marginRight: '12px'
                                                    }}></div>
                                                <span
                                                    style={{
                                                        fontSize: '14px',
                                                        fontWeight: '500',
                                                        color: 'rgba(255, 255, 255, 0.8)'
                                                    }}>
                                                    {item.emoji} {item.status}
                                                </span>
                                            </div>
                                            <span
                                                style={{
                                                    fontSize: '14px',
                                                    fontWeight: '700',
                                                    color: 'white'
                                                }}>
                                                {item.percentage}%
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </ModernChart>
                </div>

                {/* Trend Analysis */}
                <div style={{ marginBottom: '32px' }}>
                    <ModernChart
                        title="Neural Learning Trends"
                        icon={TrendingUp}>
                        <div style={{ height: '320px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={courseData.trendData}
                                    margin={{
                                        top: 10,
                                        right: 30,
                                        left: 0,
                                        bottom: 0
                                    }}>
                                    <defs>
                                        <linearGradient
                                            id="completedGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1">
                                            <stop
                                                offset="5%"
                                                stopColor="#10B981"
                                                stopOpacity={0.4}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#10B981"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                        <linearGradient
                                            id="enrolledGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1">
                                            <stop
                                                offset="5%"
                                                stopColor="#6366F1"
                                                stopOpacity={0.4}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#6366F1"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.1)"
                                    />
                                    <XAxis
                                        dataKey="month"
                                        stroke="rgba(255,255,255,0.7)"
                                    />
                                    <YAxis stroke="rgba(255,255,255,0.7)" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor:
                                                'rgba(0, 0, 0, 0.8)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '12px',
                                            color: 'white'
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="enrolled"
                                        stroke="#6366F1"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#enrolledGradient)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="completed"
                                        stroke="#10B981"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#completedGradient)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </ModernChart>
                </div>

                {/* Enhanced Insights Cards */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '24px'
                    }}>
                    {[
                        {
                            value: `${Math.round(
                                (courseData.completionData[0].count /
                                    courseData.totalCourses) *
                                    100
                            )}%`,
                            label: 'Neural Success Rate',
                            color: '#10b981',
                            icon: Star,
                            emoji: '⭐'
                        },
                        {
                            value: courseData.categoriesData[0].name,
                            label: 'Dominant Category',
                            color: '#6366f1',
                            icon: TrendingUp,
                            emoji: '🚀'
                        },
                        {
                            value:
                                courseData.completionData[1].count +
                                courseData.completionData[0].count,
                            label: 'Active Neural Nodes',
                            color: '#ec4899',
                            icon: Users,
                            emoji: '🧠'
                        }
                    ].map((insight, index) => (
                        <div key={index} style={{ position: 'relative' }}>
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundColor:
                                        'rgba(255, 255, 255, 0.05)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                                }}></div>

                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: `linear-gradient(135deg, ${insight.color}20, transparent)`,
                                    borderRadius: '20px',
                                    opacity: 0.3
                                }}></div>

                            <div
                                style={{
                                    position: 'relative',
                                    padding: '24px',
                                    textAlign: 'center'
                                }}>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        padding: '16px',
                                        borderRadius: '16px',
                                        background: `linear-gradient(135deg, ${insight.color}, ${insight.color}dd)`,
                                        marginBottom: '16px',
                                        boxShadow: `0 8px 25px ${insight.color}40`
                                    }}>
                                    <insight.icon
                                        style={{
                                            width: '24px',
                                            height: '24px',
                                            color: 'white'
                                        }}
                                    />
                                </div>
                                <p
                                    style={{
                                        fontSize: '32px',
                                        fontWeight: '900',
                                        color: 'white',
                                        marginBottom: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px'
                                    }}>
                                    <span>{insight.emoji}</span>
                                    {insight.value}
                                </p>
                                <p
                                    style={{
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        fontWeight: '500'
                                    }}>
                                    {insight.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-20px) rotate(5deg);
                    }
                }

                @keyframes pulse {
                    0%,
                    100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.5;
                    }
                }

                @media (max-width: 768px) {
                    .grid-responsive {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    )
}

export default CourseStatistics
