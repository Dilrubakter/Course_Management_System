import { NavLink, useLocation } from 'react-router-dom'

function NavBar() {
    const location = useLocation()

    // Hide navbar on the login page
    if (location.pathname === '/' || location.pathname === '/login') {
        return null
    }

    return (
        <nav className="sticky top-0 z-50  border-white/10 bg-slate-900/80 backdrop-blur supports-[backdrop-filter]:bg-slate-900/70 dark:bg-slate-900/80">
            <ul className="flex justify-between items-center">
                {/* Left side (empty or add links here) */}
                <div></div>

                {/* Right side */}
                <li></li>
            </ul>
        </nav>
    )
}

export default NavBar
