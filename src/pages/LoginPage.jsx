import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleLogin = () => {
        if (username && password) {
            // Save user info to localStorage
            localStorage.setItem(
                'user',
                JSON.stringify({ name: username, email: username })
            )
            navigate('/dashboard')
        } else {
            setError('⚠️ Please enter Gmail and Password')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center">
            {/* Background glow */}
            <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
            <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse"></div>

            {/* Card */}
            <div
                className="relative z-10 w-96 p-8 rounded-2xl 
        bg-white/10 backdrop-blur-xl border border-white/20 
        shadow-2xl text-white">
                {/* Logo */}
                <div
                    className="w-16 h-16 mx-auto mb-6 flex items-center justify-center 
          bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-xl shadow-lg">
                    <img
                        src="/src/images/icon.png"
                        alt="Logo"
                        className="w-10 h-10 object-contain"
                    />
                </div>

                {/* Title */}
                <h2 className="text-3xl font-extrabold text-center mb-6 tracking-wide">
                    Welcome Back
                </h2>
                <p className="text-center text-gray-300 mb-8 text-sm">
                    Sign in with your Gmail and password
                </p>

                {/* Username */}
                <input
                    type="text"
                    placeholder="Gmail"
                    value={username} // ✅ bind state
                    onChange={(e) => setUsername(e.target.value)} // ✅ update state
                    className="w-full mb-4 px-4 py-3 rounded-lg 
    bg-white/80 border border-gray-300 
    placeholder-gray-500 text-gray-900
    focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    value={password} // ✅ bind state
                    onChange={(e) => setPassword(e.target.value)} // ✅ update state
                    className="w-full mb-4 px-4 py-3 rounded-lg 
    bg-white/80 border border-gray-300 
    placeholder-gray-500 text-gray-900
    focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />

                {/* Error */}
                {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

                {/* Login button */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 
            hover:scale-105 transition-transform duration-300 
            text-white font-bold py-3 px-4 rounded-lg shadow-lg">
                    Login
                </button>

                {/* Extra options */}
                <p className="text-center text-gray-400 text-sm mt-6">
                    Don’t have an account?{' '}
                    <span
                        className="text-yellow-400 cursor-pointer hover:underline"
                        onClick={() => navigate('/register')}>
                        Register
                    </span>
                </p>
            </div>
        </div>
    )
}
