import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const JobCard = ({ job, savedJobs, setSavedJobs, setSavedAnimating }) => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const isSaved = savedJobs.some(j => j.id === job.id);
    const [animating, setAnimating] = useState(false);

    const toggleSave = (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Check if user is authenticated
        if (!isAuthenticated) {
            toast.error("Please login to save jobs!", {
                duration: 3000,
                action: {
                    label: 'Login',
                    onClick: () => navigate('/login')
                },
            });
            return;
        }

        setAnimating(true);
        setTimeout(() => setAnimating(false), 600);

        if (setSavedAnimating) {
            setSavedAnimating(true);
            setTimeout(() => setSavedAnimating(false), 600);
        }

        if (isSaved) {
            setSavedJobs(prev => prev.filter(j => j.id !== job.id))
            toast.error("Removed from saved")
        } else {
            setSavedJobs(prev => [...prev, job])
            toast.success("Saved successfully")
        }
    }


    return (
        <div className="block group">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 h-full hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="flex-1 pr-3 sm:pr-4">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{job.title}</h3>
                        <p className="text-gray-600 text-sm font-medium">{job.company}</p>
                    </div>

                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.23 23.23 0 0112 15c-3.183 0-5.775-.78-8.182-2.255l3.257 3.257a11.048 11.048 0 0012.85 0l3.257-3.257A23.24 23.24 0 0112 15z" />
                        </svg>
                    </div>
                </div>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-2 flex-1 min-w-0">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="truncate">{job.location || "Remote"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="truncate">{job.salary}</span>
                            </div>
                        </div>

                        <svg onClick={toggleSave} xmlns="http://www.w3.org/2000/svg" fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 sm:w-6 sm:h-6 ${isSaved ? 'text-blue-600' : 'text-gray-400'} hover:text-blue-600 cursor-pointer flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ml-2 ${animating ? 'animate-bounce' : ''}`}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                        </svg>
                    </div>
                </div>


                <Link to={`/jobs/${job.id}`} className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-medium text-blue-600 group-hover:text-blue-700">View Details</span>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>



    )
}

export default JobCard
