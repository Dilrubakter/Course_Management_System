import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../dashboard/SideBar'

const holidaysData = {
    // Example: month-year keys to arrays of holiday objects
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
    // Add more months as needed
}

function RealTimeClock() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const formattedTime = time.toLocaleTimeString([], { hour12: false })

    return (
        <div className="text-4xl font-mono text-gray-900 dark:text-gray-100">
            {formattedTime}
        </div>
    )
}

function Calendar() {

     const navigate = useNavigate()
     
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())

    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    // Get the first day of the month
    const firstDayOfMonth = new Date(year, month, 1)
    // Day of week index (0 Sunday - 6 Saturday)
    const startDay = firstDayOfMonth.getDay()

    // Number of days in the month
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    // Create an array representing all days to display including blanks for offset
    const calendarDays = []
    for (let i = 0; i < startDay; i++) {
        calendarDays.push(null) // empty slots for days before 1st
    }
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day)
    }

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

    const isSelected = (day) => {
        return (
            day === selectedDate.getDate() &&
            month === selectedDate.getMonth() &&
            year === selectedDate.getFullYear()
        )
    }

    const prevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1))
    }

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1))
    }

    const holidaysKey = `${month + 1}-${year}`
    const holidays = holidaysData[holidaysKey] || []

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={prevMonth}
                    aria-label="Previous Month"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    ‹
                </button>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                    {monthNames[month]} {year}
                </h2>
                <button
                    onClick={nextMonth}
                    aria-label="Next Month"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    ›
                </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 border-b pb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d} className="uppercase">
                        {d}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 text-center mt-3 gap-2">
                {calendarDays.map((day, idx) => {
                    if (!day) {
                        return <div key={idx} />
                    }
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
                            className={`
                py-2 rounded-lg focus:outline-none
                ${
                    isSelected(day)
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'hover:bg-blue-100 dark:hover:bg-blue-700'
                }
                ${isToday ? 'border border-blue-600 font-semibold' : ''}
                ${holiday ? 'text-red-600 font-bold' : ''}
                transition
              `}
                            title={holiday ? holiday.name : ''}>
                            {day}
                        </button>
                    )
                })}
            </div>

            {/* Selected Date Info & Clock */}
            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Selected Date:
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        {selectedDate.toDateString()}
                    </p>
                </div>

                <RealTimeClock />
            </div>

            {/* International Holidays */}
            <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">
                    International Holidays / Off Days
                </h3>
                {holidays.length === 0 ? (
                    <p className="text-gray-600 dark:text-gray-400 italic">
                        No holidays this month.
                    </p>
                ) : (
                    <ul className="list-disc list-inside space-y-1 text-red-600 dark:text-red-400 font-medium">
                        {holidays.map((holiday) => (
                            <li key={holiday.date}>
                                {holiday.date} - {holiday.name}
                            </li>
                        ))}
                    </ul>
                )}
                <div>
                    <Sidebar></Sidebar>
                </div>
            </div>
            <div>
                <button
                    onClick={() => navigate(-1)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                    ← Back
                </button>
            </div>
        </div>
    )
}

export default function CalendarPage() {
    return (
        <div className="min-h-screen bg-gradient-to-tr from-indigo-50 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
            <Calendar />
            
        </div>
        
        
    )
}
