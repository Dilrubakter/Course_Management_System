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
    Target
} from 'lucide-react'


const CourseStatistics = () => {
    const [animationDelay, setAnimationDelay] = useState(0)

    useEffect(() => {
        const timer = setTimeout(() => setAnimationDelay(1), 100)
        return () => clearTimeout(timer)
    }, [])

    // Sample data with enhanced metrics
    const courseData = {
        totalCourses: 156,
        categoriesData: [
            {
                name: 'Programming',
                count: 45,
                color: '#6366F1',
                gradient: 'from-indigo-400 to-purple-600'
            },
            {
                name: 'Design',
                count: 32,
                color: '#10B981',
                gradient: 'from-emerald-400 to-teal-600'
            },
            {
                name: 'Marketing',
                count: 28,
                color: '#F59E0B',
                gradient: 'from-amber-400 to-orange-600'
            },
            {
                name: 'Business',
                count: 24,
                color: '#EF4444',
                gradient: 'from-red-400 to-pink-600'
            },
            {
                name: 'Data Science',
                count: 18,
                color: '#8B5CF6',
                gradient: 'from-violet-400 to-purple-600'
            },
            {
                name: 'Photography',
                count: 9,
                color: '#EC4899',
                gradient: 'from-pink-400 to-rose-600'
            }
        ],
        completionData: [
            {
                status: 'Completed',
                count: 89,
                percentage: 57,
                color: '#10B981'
            },
            {
                status: 'In Progress',
                count: 45,
                percentage: 29,
                color: '#F59E0B'
            },
            {
                status: 'Not Started',
                count: 22,
                percentage: 14,
                color: '#EF4444'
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
                className={`
          relative group transform transition-all duration-500 ease-out
          ${
              animationDelay
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
          }
          hover:scale-102
        `}
                style={{ transitionDelay: `${index * 100}ms` }}>
                {/* Glassmorphism background */}
                <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-2xl"></div>

                {/* Gradient overlay */}
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 rounded-2xl`}></div>

                {/* Content */}
                <div className="relative p-6 h-full">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600 mb-1">
                                {title}
                            </p>
                            <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                                {value}
                            </p>
                            {subtitle && (
                                <p className="text-sm text-gray-500 mt-1">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        {/* Animated icon */}
                        <div
                            className={`
              relative p-3 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg
              transform transition-all duration-300 group-hover:rotate-6 group-hover:scale-110
            `}>
                            <Icon className="w-8 h-8 text-white mb-4" />
                            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    </div>

                    {/* Trend indicator */}
                    {trend && (
                        <div className="flex items-center text-xs">
                            <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                            <span className="text-green-600 font-medium">
                                +{trend}%
                            </span>
                            <span className="text-gray-500 ml-1">
                                vs last month
                            </span>
                        </div>
                    )}
                </div>

                {/* Hover glow effect */}
                <div
                    className="
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300
          bg-gradient-to-br from-gray-400 to-gray-600 blur-xl transform scale-105 -z-10
        "></div>
            </div>
        )
    }

    const ModernChart = ({ children, title, icon: Icon }) => (
        <div className="relative group">
            {/* Glassmorphism background */}
            <div className="absolute inset-0 bg-white/30 backdrop-blur-xl rounded-3xl border border-white/40 shadow-2xl"></div>

            {/* Content */}
            <div className="relative p-8">
                <div className="flex items-center mb-6">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 mr-3">
                        <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        {title}
                    </h2>
                </div>
                {children}
            </div>
        </div>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-purple-400/20 to-pink-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-700"></div>
                <div className="absolute -bottom-8 left-40 w-72 h-72 bg-gradient-to-r from-emerald-400/20 to-blue-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
            </div>

            <div className="p-8 max-w-7xl mx-auto relative z-10">
                {/* Header with modern typography */}
                <div className="mb-12 text-center">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                        Course Analytics
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Comprehensive insights into learning progress and course
                        performance
                    </p>
                </div>

                {/* Enhanced Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <StatCard
                        icon={Book}
                        title="Total Courses"
                        value={courseData.totalCourses}
                        subtitle="Available for learning"
                        gradient="from-blue-500 to-indigo-600"
                        index={0}
                        trend={12}
                    />
                    <StatCard
                        icon={Clock}
                        title="Completed"
                        value={courseData.completionData[0].count}
                        subtitle={`${courseData.completionData[0].percentage}% success rate`}
                        gradient="from-emerald-500 to-teal-600"
                        index={1}
                        trend={8}
                    />
                    <StatCard
                        icon={Clock}
                        title="In Progress"
                        value={courseData.completionData[1].count}
                        subtitle="Active learners"
                        gradient="from-amber-500 to-orange-600"
                        index={2}
                        trend={15}
                    />
                    <StatCard
                        icon={Target}
                        title="Enrollment Rate"
                        value="86%"
                        subtitle="This quarter"
                        gradient="from-violet-500 to-purple-600"
                        index={3}
                        trend={5}
                    />
                </div>

                {/* Modern Charts Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
                    {/* Enhanced Category Chart */}
                    <div className="xl:col-span-2">
                        <ModernChart title="Course Distribution" icon={Users}>
                            <div className="h-80">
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
                                                            stopColor={
                                                                entry.color
                                                            }
                                                            stopOpacity={0.8}
                                                        />
                                                        <stop
                                                            offset="100%"
                                                            stopColor={
                                                                entry.color
                                                            }
                                                            stopOpacity={0.3}
                                                        />
                                                    </linearGradient>
                                                )
                                            )}
                                        </defs>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="#f0f0f0"
                                        />
                                        <XAxis
                                            dataKey="name"
                                            angle={-45}
                                            textAnchor="end"
                                            height={80}
                                            fontSize={12}
                                            stroke="#666"
                                        />
                                        <YAxis stroke="#666" />
                                        <Tooltip
                                            formatter={(value, name, props) => [
                                                value,
                                                'Courses'
                                            ]}
                                            labelFormatter={(label) =>
                                                `Status: ${label}`
                                            }
                                            contentStyle={{
                                                backgroundColor:
                                                    'rgba(255, 255, 255, 0.95)',
                                                backdropFilter: 'blur(10px)',
                                                border: 'none',
                                                borderRadius: '12px',
                                                boxShadow:
                                                    '0 8px 32px rgba(0, 0, 0, 0.1)',
                                                color: '#374151'
                                            }}
                                            labelStyle={{
                                                color: '#111827',
                                                fontWeight: '600'
                                            }}
                                            itemStyle={{ color: '#374151' }}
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
                    </div>

                    {/* Modern Completion Donut */}
                    <div>
                        <ModernChart
                            title="Completion Status"
                            icon={CheckCircle}>
                            <div className="h-80 flex flex-col items-center justify-center">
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
                                                    stopOpacity={0.8}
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
                                                    stopOpacity={0.8}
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
                                                    stopOpacity={0.8}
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
                                            stroke="none"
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
                                                    'rgba(255, 255, 255, 0.95)',
                                                backdropFilter: 'blur(10px)',
                                                border: 'none',
                                                borderRadius: '12px',
                                                boxShadow:
                                                    '0 8px 32px rgba(0, 0, 0, 0.1)'
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>

                                {/* Modern Legend */}
                                <div className="space-y-2 w-full">
                                    {courseData.completionData.map(
                                        (item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-2 rounded-lg bg-white/50 backdrop-blur-sm">
                                                <div className="flex items-center">
                                                    <div
                                                        className="w-3 h-3 rounded-full mr-3"
                                                        style={{
                                                            backgroundColor:
                                                                item.color
                                                        }}></div>
                                                    <span className="text-sm font-medium text-gray-700">
                                                        {item.status}
                                                    </span>
                                                </div>
                                                <span className="text-sm font-bold text-gray-900">
                                                    {item.percentage}%
                                                </span>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </ModernChart>
                    </div>
                </div>

                {/* Trend Analysis */}
                <div className="mb-8">
                    <ModernChart title="Learning Trends" icon={TrendingUp}>
                        <div className="h-64">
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
                                                stopOpacity={0.3}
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
                                                stopOpacity={0.3}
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
                                        stroke="#f0f0f0"
                                    />
                                    <XAxis dataKey="month" stroke="#666" />
                                    <YAxis stroke="#666" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor:
                                                'rgba(255, 255, 255, 0.95)',
                                            backdropFilter: 'blur(10px)',
                                            border: 'none',
                                            borderRadius: '12px',
                                            boxShadow:
                                                '0 8px 32px rgba(0, 0, 0, 0.1)'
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            value: `${Math.round(
                                (courseData.completionData[0].count /
                                    courseData.totalCourses) *
                                    100
                            )}%`,
                            label: 'Success Rate',
                            gradient: 'from-emerald-500 to-teal-600',
                            icon: Star
                        },
                        {
                            value: courseData.categoriesData[0].name,
                            label: 'Top Category',
                            gradient: 'from-indigo-500 to-purple-600',
                            icon: TrendingUp
                        },
                        {
                            value:
                                courseData.completionData[1].count +
                                courseData.completionData[0].count,
                            label: 'Active Users',
                            gradient: 'from-pink-500 to-rose-600',
                            icon: Users
                        }
                    ].map((insight, index) => (
                        <div key={index} className="relative group">
                            <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl"></div>
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${insight.gradient} opacity-5 rounded-2xl`}></div>

                            <div className="relative p-6 text-center">
                                <div
                                    className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${insight.gradient} mb-4`}>
                                    <insight.icon className="w-6 h-6 text-white" />
                                </div>
                                <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
                                    {insight.value}
                                </p>
                                <p className="text-gray-600 font-medium">
                                    {insight.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CourseStatistics
