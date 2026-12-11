
import './App.css'
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AllJobs from "./pages/AllJobs";
import Companies from "./pages/Companies";
import Navbar from "./components/Navbar";
import MobileNavbar from "./components/MobileNavbar";
import ProtectedRoute from "./components/ProtectedRoute";
import JobDetails from "./components/JobDetails";
import SavedJobs from "./pages/SavedJobs";
import Application from "./pages/Application";
import MyProfile from "./pages/MyProfile";
import MyApplications from "./pages/MyApplications";
import Footer from './components/Footer'

import { Route, Routes } from 'react-router-dom';

function App() {


  return (
    <>
      <Navbar/>
      <MobileNavbar/>
      <Routes>

        {/* public route */}
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/' element={<Home />} />
        <Route path='/allJobs/' element={<AllJobs />} />
        <Route path='/companies' element={<Companies />} />
        <Route path='/jobDetails/:id' element={<JobDetails />} />
        <Route path='/allJobs/:companyId' element={<AllJobs />} />
       

        {/* protected route */}
        <Route element={<ProtectedRoute/>}>
          
          
          <Route path='/savedJobs' element={<SavedJobs />} />
          <Route path='/application/:id' element={<Application />} />
          <Route path='/myProfile' element={<MyProfile />} />
          <Route path='/myApplications' element={<MyApplications />} />

        </Route>
       

      </Routes>

       <Footer/>




    </>
  )
}

export default App
