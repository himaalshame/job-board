import React from 'react'
import JobCard from '../components/JobCard'
import { Link } from 'react-router-dom'

const Saved = ({ savedJobs, setSavedJobs }) => {
    
    if (savedJobs.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 sm:py-12 px-4">
                <div className="max-w-6xl mx-auto text-center py-12 sm:py-16">
                    <svg className="w-16 sm:w-20 h-16 sm:h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-2">No saved jobs yet</h2>
                    <p className="text-gray-500 mb-6">Start browsing and save jobs you're interested in!</p>
                    <Link to="/" className="inline-block px-4 sm:px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Browse Jobs
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8 sm:mb-10">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Saved Jobs
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600">
                        You have {savedJobs.length} saved job{savedJobs.length !== 1 ? 's' : ''}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {savedJobs.map((job) => (
                        <JobCard key={job.id} job={job} savedJobs={savedJobs} setSavedJobs={setSavedJobs} setSavedAnimating={() => {}} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Saved