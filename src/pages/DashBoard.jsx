import React from 'react'
import AnalyticsCharts from '../dashboard/AnalyticsCharts'
import TakeActions from '../dashboard/TakeActions'
import CourseStatistics from '../dashboard/CourseStatistics'
import StatCard from '../dashboard/StatCard'
import CourseForm from '../components/CourseForm'
import Sidebar from '../dashboard/SideBar'

const Dashboard = () => {
    return (
        <div className="">
            <div>
                <CourseStatistics></CourseStatistics>
            </div>

            <div>
                <AnalyticsCharts></AnalyticsCharts>
            </div>
            
            <div>
                <Sidebar></Sidebar>
            </div>
            
        </div>
    )
}

export default Dashboard
