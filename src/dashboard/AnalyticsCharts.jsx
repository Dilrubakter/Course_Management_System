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
    Target,
    ArrowUpRight,
    Zap,
    Star
} from 'lucide-react'

const CourseDistributionChart = () => {
    // Enhanced data with modern styling
    const [data] = useState([
        {
            name: 'Programming',
            value: 35,
            count: 127,
            color: '#6366f1',
            gradient: 'from-indigo-500 to-purple-600',
            trend: '+12%',
            emoji: '💻'
        },
        {
            name: 'Design',
            value: 22,
            count: 89,
            color: '#8b5cf6',
            gradient: 'from-purple-500 to-pink-600',
            trend: '+8%',
            emoji: '🎨'
        },
        {
            name: 'Business',
            value: 18,
            count: 76,
            color: '#06d6a0',
            gradient: 'from-emerald-500 to-teal-600',
            trend: '+15%',
            emoji: '📊'
        },
        {
            name: 'Marketing',
            value: 15,
            count: 63,
            color: '#f59e0b',
            gradient: 'from-amber-500 to-orange-600',
            trend: '+5%',
            emoji: '📈'
        },
        {
            name: 'Data Science',
            value: 10,
            count: 41,
            color: '#ef4444',
            gradient: 'from-red-500 to-pink-600',
            trend: '+22%',
            emoji: '🧮'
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
                className="text-sm font-bold"
                style={{
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                }}>
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        )
    }

    const totalCourses = data.reduce((sum, item) => sum + item.count, 0)

    return (
        <div
            style={{
                minHeight: '100vh',
                background:
                    'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
                padding: '24px',
                fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
            {/* Floating background elements */}
            <div
                style={{
                    position: 'absolute',
                    top: '10%',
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
                    maxWidth: '1280px',
                    margin: '0 auto',
                    transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
                    opacity: isVisible ? 1 : 0,
                    transition: 'all 1s ease-out'
                }}>
                {/* Modern Header */}
                <div
                    style={{
                        textAlign: 'center',
                        marginBottom: '64px',
                        position: 'relative'
                    }}>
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
                        Course Distribution
                    </h1>
                    <p
                        style={{
                            fontSize: '20px',
                            color: 'rgba(255, 255, 255, 0.7)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}>
                        Experience next-generation analytics with immersive data
                        visualization
                    </p>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr',
                        gap: '32px'
                    }}>
                    {/* Chart Section */}
                    <div
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(20px)',
                            borderRadius: '24px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            padding: '32px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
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
                                opacity: 0.3
                            }}></div>

                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    marginBottom: '32px'
                                }}>
                                <div
                                    style={{
                                        padding: '16px',
                                        background:
                                            'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                                        borderRadius: '16px',
                                        boxShadow:
                                            '0 10px 25px rgba(139, 92, 246, 0.3)'
                                    }}>
                                    <BarChart3
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            color: 'white'
                                        }}
                                    />
                                </div>
                                <div>
                                    <h2
                                        style={{
                                            fontSize: '24px',
                                            fontWeight: '700',
                                            color: 'white',
                                            margin: '0 0 4px 0'
                                        }}>
                                        Neural Analytics
                                    </h2>
                                    <p
                                        style={{
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            margin: 0,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                        <Zap
                                            style={{
                                                width: '16px',
                                                height: '16px'
                                            }}
                                        />
                                        Real-time data processing
                                    </p>
                                </div>
                                <div style={{ marginLeft: 'auto' }}>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '4px 12px',
                                            backgroundColor:
                                                'rgba(16, 185, 129, 0.2)',
                                            borderRadius: '50px',
                                            border: '1px solid rgba(16, 185, 129, 0.3)'
                                        }}>
                                        <div
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                backgroundColor: '#10b981',
                                                borderRadius: '50%',
                                                animation: 'pulse 2s infinite'
                                            }}></div>
                                        <span
                                            style={{
                                                fontSize: '14px',
                                                color: '#34d399',
                                                fontWeight: '500'
                                            }}>
                                            Live
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div
                                style={{
                                    height: '400px',
                                    position: 'relative'
                                }}>
                                <ResponsiveContainer width="100%" height="100%">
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
                                                        stopColor={entry.color}
                                                        stopOpacity={0.9}
                                                    />
                                                    <stop
                                                        offset="100%"
                                                        stopColor={entry.color}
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
                                            onMouseLeave={onPieLeave}>
                                            {data.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={`url(#gradient-${index})`}
                                                    stroke={
                                                        activeIndex === index
                                                            ? 'rgba(255,255,255,0.8)'
                                                            : 'rgba(255,255,255,0.1)'
                                                    }
                                                    strokeWidth={
                                                        activeIndex === index
                                                            ? 3
                                                            : 1
                                                    }
                                                    style={{
                                                        filter:
                                                            activeIndex ===
                                                            index
                                                                ? 'drop-shadow(0 0 20px rgba(255,255,255,0.3)) brightness(1.2)'
                                                                : 'drop-shadow(0 4px 15px rgba(0,0,0,0.3))',
                                                        transform:
                                                            activeIndex ===
                                                            index
                                                                ? 'scale(1.05)'
                                                                : 'scale(1)',
                                                        transformOrigin:
                                                            'center',
                                                        transition:
                                                            'all 0.3s ease'
                                                    }}
                                                />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>

                                {/* Center content */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '50%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        textAlign: 'center',
                                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                                        backdropFilter: 'blur(10px)',
                                        borderRadius: '50%',
                                        padding: '32px',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                    <div
                                        style={{
                                            fontSize: '36px',
                                            fontWeight: '900',
                                            color: 'white',
                                            marginBottom: '4px'
                                        }}>
                                        {totalCourses}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '2px'
                                        }}>
                                        Total Courses
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px'
                        }}>
                        {/* Total Portfolio Card */}
                        <div
                            style={{
                                background:
                                    'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 214, 160, 0.1) 100%)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '24px',
                                padding: '24px',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.transform = 'scale(1.02)')
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.transform = 'scale(1)')
                            }>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '-64px',
                                    right: '-64px',
                                    width: '128px',
                                    height: '128px',
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    borderRadius: '50%'
                                }}></div>

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    position: 'relative'
                                }}>
                                <div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            marginBottom: '12px'
                                        }}>
                                        <BookOpen
                                            style={{
                                                width: '24px',
                                                height: '24px',
                                                color: '#06b6d4'
                                            }}
                                        />
                                        <span
                                            style={{
                                                fontWeight: '700',
                                                textTransform: 'uppercase',
                                                fontSize: '14px',
                                                color: 'rgba(255, 255, 255, 0.8)',
                                                letterSpacing: '1px'
                                            }}>
                                            Total Portfolio
                                        </span>
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '48px',
                                            fontWeight: '900',
                                            color: 'white',
                                            marginBottom: '8px'
                                        }}>
                                        {totalCourses}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '14px',
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                        <TrendingUp
                                            style={{
                                                width: '16px',
                                                height: '16px',
                                                color: '#10b981'
                                            }}
                                        />
                                        +18% this quarter
                                    </div>
                                </div>
                                <div
                                    style={{
                                        padding: '16px',
                                        backgroundColor:
                                            'rgba(255, 255, 255, 0.1)',
                                        backdropFilter: 'blur(10px)',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                    <Target
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            color: '#a855f7'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Top Category Card */}
                        <div
                            style={{
                                background:
                                    'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.1) 100%)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '24px',
                                padding: '24px',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.transform = 'scale(1.02)')
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.transform = 'scale(1)')
                            }>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}>
                                <div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            marginBottom: '12px'
                                        }}>
                                        <Award
                                            style={{
                                                width: '20px',
                                                height: '20px',
                                                color: '#fbbf24'
                                            }}
                                        />
                                        <span
                                            style={{
                                                fontWeight: '700',
                                                textTransform: 'uppercase',
                                                fontSize: '12px',
                                                color: 'rgba(255, 255, 255, 0.8)',
                                                letterSpacing: '1px'
                                            }}>
                                            Leading Category
                                        </span>
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '24px',
                                            fontWeight: '700',
                                            color: 'white',
                                            marginBottom: '4px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                        <span style={{ fontSize: '20px' }}>
                                            {data[0].emoji}
                                        </span>
                                        {data[0].name}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '14px',
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                        <ArrowUpRight
                                            style={{
                                                width: '16px',
                                                height: '16px',
                                                color: '#10b981'
                                            }}
                                        />
                                        {data[0].trend} growth
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div
                                        style={{
                                            fontSize: '32px',
                                            fontWeight: '900',
                                            color: 'white'
                                        }}>
                                        {data[0].count}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '12px',
                                            color: 'rgba(255, 255, 255, 0.6)'
                                        }}>
                                        courses
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Category Breakdown */}
                        <div
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '24px',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                padding: '24px'
                            }}>
                            <h3
                                style={{
                                    fontWeight: '700',
                                    fontSize: '20px',
                                    color: 'white',
                                    marginBottom: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}>
                                <div
                                    style={{
                                        padding: '12px',
                                        background:
                                            'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                                        borderRadius: '12px'
                                    }}>
                                    <TrendingUp
                                        style={{
                                            width: '20px',
                                            height: '20px',
                                            color: 'white'
                                        }}
                                    />
                                </div>
                                Neural Breakdown
                            </h3>

                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px'
                                }}>
                                {data.map((item, index) => (
                                    <div
                                        key={item.name}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '20px',
                                            borderRadius: '16px',
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer',
                                            backgroundColor:
                                                activeIndex === index
                                                    ? 'rgba(255, 255, 255, 0.1)'
                                                    : 'rgba(255, 255, 255, 0.05)',
                                            border:
                                                activeIndex === index
                                                    ? '1px solid rgba(255, 255, 255, 0.2)'
                                                    : '1px solid rgba(255, 255, 255, 0.05)',
                                            transform:
                                                activeIndex === index
                                                    ? 'translateY(-2px)'
                                                    : 'translateY(0)'
                                        }}
                                        onMouseEnter={() =>
                                            setActiveIndex(index)
                                        }
                                        onMouseLeave={() =>
                                            setActiveIndex(null)
                                        }>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '16px'
                                            }}>
                                            <div
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.color,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '16px',
                                                    transition:
                                                        'transform 0.3s ease',
                                                    transform:
                                                        activeIndex === index
                                                            ? 'scale(1.2)'
                                                            : 'scale(1)'
                                                }}>
                                                {item.emoji}
                                            </div>
                                            <div>
                                                <div
                                                    style={{
                                                        fontWeight: '700',
                                                        color: 'white',
                                                        marginBottom: '4px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '8px'
                                                    }}>
                                                    {item.name}
                                                    <span
                                                        style={{
                                                            fontSize: '12px',
                                                            padding: '2px 8px',
                                                            backgroundColor:
                                                                'rgba(16, 185, 129, 0.2)',
                                                            color: '#34d399',
                                                            borderRadius:
                                                                '50px',
                                                            border: '1px solid rgba(16, 185, 129, 0.3)'
                                                        }}>
                                                        {item.trend}
                                                    </span>
                                                </div>
                                                <div
                                                    style={{
                                                        fontSize: '14px',
                                                        color: 'rgba(255, 255, 255, 0.6)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '8px'
                                                    }}>
                                                    <Star
                                                        style={{
                                                            width: '12px',
                                                            height: '12px'
                                                        }}
                                                    />
                                                    {(
                                                        (item.count /
                                                            totalCourses) *
                                                        100
                                                    ).toFixed(1)}
                                                    % of portfolio
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ textAlign: 'right' }}>
                                            <div
                                                style={{
                                                    fontSize: '24px',
                                                    fontWeight: '900',
                                                    color: 'white'
                                                }}>
                                                {item.count}
                                            </div>
                                            <div
                                                style={{
                                                    fontSize: '14px',
                                                    fontWeight: '600',
                                                    background:
                                                        'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
                                                    WebkitBackgroundClip:
                                                        'text',
                                                    WebkitTextFillColor:
                                                        'transparent',
                                                    backgroundClip: 'text'
                                                }}>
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
            `}</style>
        </div>
    )
}

export default CourseDistributionChart
