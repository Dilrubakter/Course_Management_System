import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const holidaysData = {
    '8-2025': [
        { date: 15, name: 'Independence Day (India)' },
        { date: 19, name: 'World Humanitarian Day' },
        {
            date: 30,
            name: 'International Day of the Victims of Enforced Disappearances'
        }
    ],
    '9-2025': [
        { date: 1, name: 'Labor Day (International)' },
        { date: 21, name: 'International Day of Peace' }
    ]
}

function RealTimeClock() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="text-3xl font-mono bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            {time.toLocaleTimeString([], { hour12: false })}
        </div>
    )
}

function Calendar() {
    const navigate = useNavigate()
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())

    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDayOfMonth = new Date(year, month, 1)
    const startDay = firstDayOfMonth.getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const calendarDays = []
    for (let i = 0; i < startDay; i++) calendarDays.push(null)
    for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d)

    const monthNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ]

    const isSelected = (day) =>
        day === selectedDate.getDate() &&
        month === selectedDate.getMonth() &&
        year === selectedDate.getFullYear()

    const holidaysKey = `${month + 1}-${year}`
    const holidays = holidaysData[holidaysKey] || []

    return (
        <div
            className="max-w-4xl mx-auto p-6 
                    bg-white/5 backdrop-blur-xl border border-white/10 
                    rounded-2xl shadow-lg text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
                    className="hover:text-sky-400 transition">
                    ‹
                </button>
                <h2 className="text-2xl font-bold">
                    {monthNames[month]} {year}
                </h2>
                <button
                    onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
                    className="hover:text-sky-400 transition">
                    ›
                </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-300 border-b border-white/10 pb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d}>{d}</div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 text-center mt-3 gap-2">
                {calendarDays.map((day, idx) => {
                    if (!day) return <div key={idx} />
                    const isToday =
                        day === new Date().getDate() &&
                        month === new Date().getMonth() &&
                        year === new Date().getFullYear()
                    const holiday = holidays.find((h) => h.date === day)

                    return (
                        <button
                            key={idx}
                            onClick={() =>
                                setSelectedDate(new Date(year, month, day))
                            }
                            title={holiday ? holiday.name : ''}
                            className={`
                py-2 rounded-lg transition
                ${
                    isSelected(day)
                        ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                        : 'hover:bg-white/10'
                }
                ${isToday ? 'border border-sky-400 font-semibold' : ''}
                ${holiday ? 'text-red-400 font-bold' : ''}
              `}>
                            {day}
                        </button>
                    )
                })}
            </div>

            {/* Selected Date & Clock */}
            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-lg font-semibold">Selected Date:</h3>
                    <p className="text-gray-300">
                        {selectedDate.toDateString()}
                    </p>
                </div>
                <RealTimeClock />
            </div>

            {/* Holidays */}
            <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3">
                    International Holidays
                </h3>
                {holidays.length === 0 ? (
                    <p className="text-gray-400 italic">
                        No holidays this month.
                    </p>
                ) : (
                    <ul className="list-disc list-inside space-y-1 text-red-400 font-medium">
                        {holidays.map((h) => (
                            <li key={h.date}>
                                {h.date} - {h.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Back Button */}
            <div className="mt-6 flex justify-between items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow hover:scale-105 transition">
                    ← Back
                </button>
                <Sidebar />
            </div>
        </div>
    )
}

export default function CalendarPage() {
    return (
        <div
            className="min-h-screen 
                    bg-[linear-gradient(135deg,#0f0f23_0%,#1a1a2e_25%,#16213e_50%,#0f3460_75%,#533483_100%)]
                    flex items-center justify-center p-4">
            <Calendar />
        </div>
    )
}
