import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { logoutUser } from "../features/auth/authSlice";
import { persistor } from "../app/store";
import { FaAngleDown, FaArrowDown } from 'react-icons/fa';

const Navbar = () => {

    const navigation = useNavigate();

    const dispatch = useDispatch();

    const user = useSelector((state) => state.user.user);

    const logoutHandler = () => {
        dispatch(logoutUser());
        navigation("/");

    }
    return (
        <div className='hidden sm:hidden md:block lg:block'>
            <nav className=" z-10  bg-black shadow w-full text-white px-6 py-4">
                <div className=" flex items-center justify-between">

                    <NavLink to="/" >
                        <div className="text-2xl font-bold"> JobPortal
                        </div>
                    </NavLink>
                    <div className="absolute left-1/2 -translate-x-1/2  flex items-center gap-8">
                        <NavLink to="/" className="text-white font-bold" > Home </NavLink>
                        <NavLink to="/AllJobs" className="text-gray-100"> Jobs </NavLink>
                        <NavLink to="/Companies" className="text-gray-100"> Companies </NavLink>
                      
                    </div>

                    {
                        user ?
                            (

                                <div className='relative group'>
                                    <div className=' flex items-center gap-3 cursor-pointer'>
                                        <img src={user.profilePhoto} alt="Profile" className=" w-10 h-10 rounded-full object-cover" />
                                        <FaAngleDown/>
                                        </div>

                                        <ul className="navDrop hidden group-hover:block bg-white border rounded-2xl p-2 absolute top-full w-40 z-50 right-0 shadow-lg">
                                            <NavLink to="/myProfile"><li className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>My Profile</li></NavLink>
                                            <NavLink to="/myApplications" className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>My Applications</NavLink>
                                            
                                            <NavLink to="/savedJobs"><li className='text-black text-sm  p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>Saved Jobs</li></NavLink>
                                            <li className='text-black text-sm  p-2 hover:bg-gray-100 rounded-lg cursor-pointer'  onClick={logoutHandler}>Logout</li>
                                        </ul>
                                    
                                </div>
                            )
                            :

                            (
                                <div className="flex items-center gap-3">
                                    <NavLink to="/login" className="px-4 py-2  border-white rounded-lg hover:bg-white hover:text-black" > Login </NavLink>
                                    <NavLink to="/register" className="px-4 py-2 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400  " > Register </NavLink>
                                </div>
                            )
                    }
                </div>
            </nav>
        </div>
    )
}

export default Navbar
