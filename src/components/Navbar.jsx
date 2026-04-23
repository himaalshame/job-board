import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Filters from './Filters';
import { useAuth } from '../context/AuthContext';

const Navbar = ({search , setSearch, location , setLocation, jobType, setJobType, savedAnimating}) => {
    const { user, isAuthenticated, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div>
            <nav className="flex items-center justify-between px-4 sm:px-6 md:px-16 lg:px-24 xl:px-40 py-3 sm:py-4 bg-slate-900 shadow-lg fixed top-0 left-0 right-0 z-50">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.23 23.23 0 0112 15c-3.183 0-5.775-.78-8.182-2.255M15 9a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <span className="text-lg sm:text-xl font-bold text-white">
                        Job<span className="text-blue-400">Board</span>
                    </span>
                </Link>

                    <button
                    aria-label="Menu"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="xl:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
                >
                    <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="21" height="1.5" rx=".75" fill="white" />
                        <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="white" />
                        <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="white" />
                    </svg>
                </button>

                <div className={`absolute xl:hidden top-[60px] left-0 w-full bg-slate-800 shadow-md py-4 flex-col gap-2 px-4 sm:px-6 ${isMenuOpen ? 'flex' : 'hidden'}`}>
                    <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-blue-400 transition-colors text-white">Jobs</Link>
                    <Link to="/saved" onClick={() => setIsMenuOpen(false)} className={`block py-2 hover:text-blue-400 transition-colors text-white ${savedAnimating ? 'animate-bounce' : ''}`}>Saved</Link>
                    {isAuthenticated ? (
                        <div className="flex flex-col gap-2">
                            <span className="text-white text-sm py-2">Hello, {user?.name}</span>
                            <button
                                onClick={() => { logout(); setIsMenuOpen(false); }}
                                className="cursor-pointer px-6 py-2 bg-red-500 hover:bg-red-600 transition text-white rounded-lg text-sm w-full sm:w-auto font-medium"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className="cursor-pointer px-6 py-2 mt-2 bg-blue-500 hover:bg-blue-600 transition text-white rounded-lg text-sm w-full sm:w-auto font-medium text-center"
                        >
                            Login
                        </Link>
                    )}
                </div>

                <div className="mb-4 sm:mb-0">
                    <Filters
                        search={search}
                        setSearch={setSearch}
                        location={location}
                        setLocation={setLocation}
                        jobType={jobType}
                        setJobType={setJobType}
                    />
                </div>
                

                <div className="hidden xl:flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-1 text-white hover:text-blue-400 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.23 23.23 0 0112 15c-3.183 0-5.775-.78-8.182-2.255M15 9a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Jobs
                    </Link>
                    <Link to="/saved" className={`flex items-center gap-1 text-white hover:text-blue-400 transition-colors ${savedAnimating ? 'animate-bounce' : ''}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        Saved
                    </Link>

                    {isAuthenticated ? (
                        <div className="relative" ref={userMenuRef}>
                            <button
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-white text-sm font-medium">{user?.name}</span>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {isUserMenuOpen && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                                    <div className="px-4 py-2 border-b border-gray-100">
                                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                                        <p className="text-xs text-gray-500">{user?.email}</p>
                                    </div>
                                    <button
                                        onClick={() => { logout(); setIsUserMenuOpen(false); }}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-white hover:text-blue-400 transition-colors font-medium">
                                Sign In
                            </Link>
                            <Link to="/register" className="cursor-pointer px-6 py-2 bg-blue-500 hover:bg-blue-600 transition text-white rounded-lg font-medium shadow-md">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    )
}

export default Navbar