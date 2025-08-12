import { NavLink, useLocation } from 'react-router-dom'

function NavBar() {
    const location = useLocation()

    // Hide navbar on the login page
    if (location.pathname === '/' || location.pathname === '/login') {
        return null
    }

    return (
        <nav className="bg-gray-800 text-white p-4">
            <ul className="flex justify-between items-center">
                {/* Left side (empty or add links here) */}
                <div></div>
                

                {/* Right side */}
                <li>
                    <NavLink
                        to="/login"
                        className="text-xl px-4 py-2 rounded hover:bg-gray-600 transition-colors">
                        Logout
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default NavBar
