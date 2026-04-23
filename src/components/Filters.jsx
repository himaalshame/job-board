import React from 'react'



const Filters = ({search , setSearch , location , setLocation, jobType, setJobType}) => {

    return (

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center px-4 sm:px-0">

            <div className="relative flex-1 max-w-lg">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />

                    </svg>

                </div>

                <input

                    placeholder='Search jobs...'

                    type='text'

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm"

                />

            </div>



            <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />

                    </svg>

                </div>

                <select

                    value={location}

                    onChange={(e)=>setLocation(e.target.value)}

                    className="pl-10 pr-8 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer min-w-[140px] text-white text-sm"

                >

                    <option value="" className="bg-slate-800">All Locations</option>

                    <option value="remote" className="bg-slate-800">Remote</option>

                    <option value="cairo" className="bg-slate-800">Cairo, Egypt</option>

                    <option value="alexandria" className="bg-slate-800">Alexandria, Egypt</option>

                    <option value="giza" className="bg-slate-800">Giza, Egypt</option>

                    <option value="sharm-el-sheikh" className="bg-slate-800">Sharm El Sheikh, Egypt</option>

                    <option value="london" className="bg-slate-800">London, UK</option>

                    <option value="new-york" className="bg-slate-800">New York, USA</option>

                    <option value="berlin" className="bg-slate-800">Berlin, Germany</option>

                    <option value="dubai" className="bg-slate-800">Dubai, UAE</option>

                </select>

                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">

                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />

                    </svg>

                </div>

            </div>



            <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />

                    </svg>

                </div>

                <select

                    value={jobType}

                    onChange={(e)=>setJobType(e.target.value)}

                    className="pl-10 pr-8 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer min-w-[140px] text-white text-sm"

                >

                    <option value="" className="bg-slate-800">All Types</option>

                    <option value="full-time" className="bg-slate-800">Full-time</option>

                    <option value="part-time" className="bg-slate-800">Part-time</option>

                    <option value="contract" className="bg-slate-800">Contract</option>

                    <option value="freelance" className="bg-slate-800">Freelance</option>

                </select>

                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">

                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />

                    </svg>

                </div>

            </div>



            <button

                onClick={() => {

                    setSearch("");

                    setLocation("");

                    setJobType("");

                }}

                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all text-sm font-medium"

            >

                Clear

            </button>

        </div>

    )

}



export default Filters

