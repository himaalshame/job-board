import React, { useEffect, useState } from 'react'
import Jobs from './pages/Jobs'
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom'
import JobDetails from './pages/JobDetails'
import Navbar from './components/Navbar'
import Saved from './pages/Saved'
import { Toaster } from 'react-hot-toast'
import Register from './pages/Register'
import Login from './pages/Login'
import { useAuth } from './context/AuthContext'

const App = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  const [savedJobs, setSavedJobs] = useState(() => {
    const stored = localStorage.getItem("savedJobs");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [savedAnimating, setSavedAnimating] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Toaster />
      <Navbar search={search} setSearch={setSearch} location={location} setLocation={setLocation} jobType={jobType} setJobType={setJobType} savedAnimating={savedAnimating} />
      <div className='pt-14'>
        <Routes>
          <Route path='/' element={<Jobs savedJobs={savedJobs} setSavedJobs={setSavedJobs} search={search} location={location} jobType={jobType} setSavedAnimating={setSavedAnimating} />} />
          <Route path='/jobs/:id' element={<JobDetails />} />
          <Route path='/saved' element={
            isAuthenticated ? <Saved savedJobs={savedJobs} setSavedJobs={setSavedJobs} /> : <Navigate to="/login" replace />
          } />
          <Route path='/register' element={
            isAuthenticated ? <Navigate to="/" replace /> : <Register />
          } />
          <Route path='/login' element={
            isAuthenticated ? <Navigate to="/" replace /> : <Login />
          } />
        </Routes>
      </div>
    </HashRouter>
  )
}

export default App
