import React, { useState, useEffect } from 'react'
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Legend,
    Tooltip
} from 'recharts'
import {
    TrendingUp,
    BookOpen,
    Users,
    BarChart3,
    Sparkles,
    Award,
    Target
} from 'lucide-react'

const CourseDistributionChart = () => {
    // Sample data with enhanced styling
    const [data] = useState([
        {
            name: 'Programming',
            value: 35,
            count: 127,
            color: '#6366f1',
            gradient: 'from-indigo-500 to-purple-600'
        },
        {
            name: 'Design',
            value: 22,
            count: 89,
            color: '#8b5cf6',
            gradient: 'from-purple-500 to-pink-600'
        },
        {
            name: 'Business',
            value: 18,
            count: 76,
            color: '#06d6a0',
            gradient: 'from-emerald-500 to-teal-600'
        },
        {
            name: 'Marketing',
            value: 15,
            count: 63,
            color: '#f59e0b',
            gradient: 'from-amber-500 to-orange-600'
        },
        {
            name: 'Data Science',
            value: 10,
            count: 41,
            color: '#ef4444',
            gradient: 'from-red-500 to-pink-600'
        }
    ])

    const [activeIndex, setActiveIndex] = useState(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const onPieEnter = (_, index) => {
        setActiveIndex(index)
    }

    const onPieLeave = () => {
        setActiveIndex(null)
    }

    // Remove custom tooltip - we'll use glass effect only
    const CustomTooltip = () => null

    const CustomLabel = ({
        cx,
        cy,
        midAngle,
        innerRadius,
        outerRadius,
        percent,
        index
    }) => {
        if (percent < 0.05) return null

        const RADIAN = Math.PI / 180
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5
        const x = cx + radius * Math.cos(-midAngle * RADIAN)
        const y = cy + radius * Math.sin(-midAngle * RADIAN)

        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                className="text-sm font-bold drop-shadow-lg"
                style={{
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
                    animation: `fadeIn 0.8s ease-out ${index * 0.2}s both`
                }}>
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        )
    }

    const totalCourses = data.reduce((sum, item) => sum + item.count, 0)

    return (
        
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
            <div
                className={`max-w-7xl mx-auto transform transition-all duration-1000 ${
                    isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-8 opacity-0'
                }`}>
                {/* Floating Header */}
                <div className="text-center mb-12 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 blur-3xl rounded-full"></div>
                    <div className="relative">
                        
                        <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 bg-clip-text text-transparent mb-4">
                            Course Distribution
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Discover insights across your educational portfolio
                            with beautiful, interactive analytics
                        </p>
                    </div>
                </div>

                <div className="grid xl:grid-cols-3 gap-8">
                    {/* Enhanced Chart Section */}
                    <div className="xl:col-span-2">
                        <div className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 relative overflow-hidden">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-5">
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        backgroundImage:
                                            'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.5) 1px, transparent 0)',
                                        backgroundSize: '20px 20px'
                                    }}></div>
                            </div>

                            <div className="relative">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                                        <BarChart3 className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800">
                                            Interactive Distribution
                                        </h2>
                                        <p className="text-gray-600">
                                            Hover over segments for detailed
                                            insights
                                        </p>
                                    </div>
                                </div>

                                <div className="h-96 relative">
                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%">
                                        <PieChart>
                                            <defs>
                                                {data.map((entry, index) => (
                                                    <linearGradient
                                                        key={`gradient-${index}`}
                                                        id={`gradient-${index}`}
                                                        x1="0%"
                                                        y1="0%"
                                                        x2="100%"
                                                        y2="100%">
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
                                                            stopOpacity={1}
                                                        />
                                                    </linearGradient>
                                                ))}
                                            </defs>
                                            <Pie
                                                data={data}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                label={CustomLabel}
                                                outerRadius={140}
                                                innerRadius={60}
                                                paddingAngle={2}
                                                dataKey="value"
                                                onMouseEnter={onPieEnter}
                                                onMouseLeave={onPieLeave}
                                                className="cursor-pointer">
                                                {data.map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={`url(#gradient-${index})`}
                                                        stroke={
                                                            activeIndex ===
                                                            index
                                                                ? 'rgba(255,255,255,0.8)'
                                                                : 'rgba(255,255,255,0.1)'
                                                        }
                                                        strokeWidth={
                                                            activeIndex ===
                                                            index
                                                                ? 3
                                                                : 1
                                                        }
                                                        className="transition-all duration-500"
                                                        style={{
                                                            filter:
                                                                activeIndex ===
                                                                index
                                                                    ? 'drop-shadow(0 8px 32px rgba(0,0,0,0.3)) brightness(1.1)'
                                                                    : 'drop-shadow(0 4px 15px rgba(0,0,0,0.1))',
                                                            transform:
                                                                activeIndex ===
                                                                index
                                                                    ? 'scale(1.05)'
                                                                    : 'scale(1)',
                                                            transformOrigin:
                                                                'center',
                                                            opacity:
                                                                activeIndex ===
                                                                index
                                                                    ? 0.95
                                                                    : 0.85
                                                        }}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip content={null} />
                                        </PieChart>
                                    </ResponsiveContainer>

                                    {/* Center Circle Content */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="text-center bg-white/80 backdrop-blur-sm rounded-full p-6 shadow-xl border border-white/40">
                                            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                                                {totalCourses}
                                            </div>
                                            <div className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                                                Total Courses
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Stats Section */}
                    <div className="space-y-6">
                        {/* Floating Stats Cards */}
                        <div className="grid gap-4">
                            {/* Total Courses Mega Card */}
                            <div className="bg-gradient-to-br from-indigo-100 via-white-100 to-teal-500 rounded-3xl p-6 text-blue  shadow-2xl relative overflow-hidden transform hover:scale-105 transition-all duration-300">
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>

                                <div className="relative flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <BookOpen className="w-6 h-6" />
                                            <span className="font-bold uppercase tracking-wider text-sm opacity-90">
                                                Total Courses
                                            </span>
                                        </div>
                                        <div className="text-4xl font-black mb-1">
                                            {totalCourses}
                                        </div>
                                        <div className="text-sm opacity-80">
                                            Across all categories
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                                        <Target className="w-8 h-8" />
                                    </div>
                                </div>
                            </div>

                            {/* Top Performer Card */}
                            <div className="bg-gradient-to-br from-indigo-100 via-white-600 to-teal-500 rounded-3xl p-6 text-blue shadow-2xl relative overflow-hidden transform hover:scale-105 transition-all duration-300">
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                                <div className="relative flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <Award className="w-5 h-5" />
                                            <span className="font-bold uppercase tracking-wider text-xs opacity-90">
                                                Top Category
                                            </span>
                                        </div>
                                        <div className="text-2xl font-bold mb-1">
                                            {data[0].name}
                                        </div>
                                        <div className="text-sm opacity-80">
                                            {data[0].value}% market share
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-black">
                                            {data[0].count}
                                        </div>
                                        <div className="text-xs opacity-80">
                                            courses
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Category List */}
                        <div className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-6">
                            <h3 className="font-bold text-xl text-gray-800 mb-6 flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl">
                                    <TrendingUp className="w-5 h-5 text-white" />
                                </div>
                                Category Breakdown
                            </h3>

                            <div className="space-y-3">
                                {data.map((item, index) => (
                                    <div
                                        key={item.name}
                                        className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 ${
                                            activeIndex === index
                                                ? 'bg-gradient-to-r from-white to-gray-50 shadow-xl border-2 border-indigo-200'
                                                : 'bg-white/40 hover:bg-white/60 border border-white/30'
                                        }`}
                                        onMouseEnter={() =>
                                            setActiveIndex(index)
                                        }
                                        onMouseLeave={() =>
                                            setActiveIndex(null)
                                        }
                                        style={{
                                            animationDelay: `${index * 0.1}s`
                                        }}>
                                        <div className="flex items-center gap-4">
                                            <div className="relative">
                                                <div
                                                    className={`w-6 h-6 rounded-full shadow-lg transition-all duration-300 ${
                                                        activeIndex === index
                                                            ? 'scale-125 shadow-xl'
                                                            : ''
                                                    }`}
                                                    style={{
                                                        backgroundColor:
                                                            item.color
                                                    }}
                                                />
                                                {activeIndex === index && (
                                                    <div
                                                        className="absolute inset-0 w-6 h-6 rounded-full animate-ping"
                                                        style={{
                                                            backgroundColor:
                                                                item.color,
                                                            opacity: 0.3
                                                        }}
                                                    />
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-800 group-hover:text-indigo-700 transition-colors">
                                                    {item.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {(
                                                        (item.count /
                                                            totalCourses) *
                                                        100
                                                    ).toFixed(1)}
                                                    % of portfolio
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="text-2xl font-black text-gray-800 group-hover:text-indigo-700 transition-colors">
                                                {item.count}
                                            </div>
                                            <div className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                                                {item.value}%
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    )
}

export default CourseDistributionChart
