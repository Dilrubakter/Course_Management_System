import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = () => {
        if (username && password) {
            navigate('/dashboard') 
        } else {
            alert('Please enter username and password')
        }
    }

    return (
        <div className="h-screen w-screen overflow-hidden absolute top-0 left-0  flex items-center justify-center  bg-gradient-to-br  from-gray-800 to-gray-900">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-96 ">
                {/* Logo */}
                <div className="w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <img
                        src="/src/images/icon.png"
                        alt="Logo"
                        className="w-10 h-10 object-contain"
                    />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Login
                </h2>

                {/* Username */}
                <input
                    type="text"
                    placeholder="Gmail"
                    className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Login button */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg">
                    Login
                </button>
            </div>
        </div>
    )
}
