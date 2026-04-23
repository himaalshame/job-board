import React, { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import Filters from "../components/Filters";
import PaginationData from "../components/PaginationData";

const Jobs = ({savedJobs , setSavedJobs ,search , location , jobType , setSavedAnimating }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(9);




    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch("https://remotive.com/api/remote-jobs");
                const data = await res.json();

                const formattedJobs = data.jobs.map((job) => ({
                    ...job,
                    company: job.company_name,
                    location: job.candidate_required_location,
                    salary: job.salary || "Not specified",
                }));
                setJobs(formattedJobs);

                setLoading(false);
            } catch (err) {
                console.log("Error fetching jobs", err);
            }
        };
        fetchJobs();
    }, []);

    // Return to the first page

    useEffect(() => {
        setCurrentPage(1);
    }, [search, location, jobType]);
    

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-600 font-medium">Loading jobs...</p>
                </div>
            </div>
        );
    }

    const filterJobs = jobs.filter((job) => {
        const term = search.toLowerCase();

        const matchesSearch =
            job.title.toLowerCase().includes(term) ||
            job.company.toLowerCase().includes(term);

        const matchesLocation = location === "" || job.location === location;

        const matchesJobType = jobType === "" || job.job_type === jobType;

        return matchesSearch && matchesLocation && matchesJobType;
    });

    const totalPages = Math.ceil(filterJobs.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;

    const paginatedJobs = filterJobs.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8 sm:mb-10">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Find Your Dream Job
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                        Discover thousands of remote opportunities from top companies around
                        the world
                    </p>
                </div>

                

                

                {paginatedJobs.length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                        <svg
                            className="w-16 sm:w-20 h-16 sm:h-20 text-gray-300 mx-auto mb-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        <p className="text-lg sm:text-xl text-gray-500">
                            No jobs found matching your criteria
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {paginatedJobs.map((job) => (
                            <JobCard key={job.id} job={job}  savedJobs={savedJobs}  setSavedJobs={setSavedJobs} setSavedAnimating={setSavedAnimating} />
                        ))}
                    </div>
                )}
            </div>

            <PaginationData
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
            
        </div>
        
    );
};

export default Jobs;
