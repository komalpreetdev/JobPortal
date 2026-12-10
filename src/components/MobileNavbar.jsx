import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { logoutUser } from "../features/auth/authSlice";
import { persistor } from "../app/store";
import { FaAngleDown, FaBars } from 'react-icons/fa';

const MobileNavbar = () => {

    const navigation = useNavigate();

    const [showMenu, setShowMenu] = useState(false);

    const [profileDrop, setProfileDrop] = useState(false);

    const dispatch = useDispatch();

    const user = useSelector((state) => state.user.user);

    const logoutHandler = () => {
        dispatch(logoutUser());
        navigation("/");

    }




    return (
        <div className='block sm:block md:hidden lg:hidden'>
            <nav className=" z-10  bg-black shadow w-full text-white px-6 py-4">
                <div className='flex items-center justify-between'>

                    <div className='relative '>
                        <div className=' flex items-center gap-3 cursor-pointer'>
                            <FaBars onClick={() => setShowMenu(!showMenu)} className='text-2xl cursor-pointer' />
                        </div>
                        {
                            showMenu && (
                                <ul className="navDrop bg-white border rounded-2xl p-2 absolute top-10 w-40 z-50 left-0 shadow-lg">
                                    <NavLink to="/" onClick={() => setShowMenu(false)}><li className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>Home</li></NavLink>
                                    <NavLink to="/AllJobs" onClick={() => setShowMenu(false)}><li className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>All Jobs</li></NavLink>
                                    <NavLink to="/Companies" onClick={() => setShowMenu(false)}><li className='text-black text-sm  p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>Companies</li></NavLink>
                                </ul>
                            )

                        }

                    </div>

                    <NavLink to="/" className="absolute left-1/2 -translate-x-1/2">
                        <div className="text-2xl font-bold"> JobPortal
                        </div>
                    </NavLink>

                    {
                        user ?
                            (

                                <div className='relative' onClick={() => setProfileDrop(!profileDrop)}>
                                    <div className=' flex items-center gap-3 cursor-pointer'>
                                        <img src={user.profilePhoto} alt="Profile" className=" w-10 h-10 rounded-full object-cover" />
                                        <FaAngleDown />
                                    </div>

                                    {
                                        profileDrop &&
                                        <ul className="navDrop   bg-white border rounded-2xl p-2 absolute top-full w-40 z-50 right-0 shadow-lg">
                                            <NavLink to="/myProfile"><li className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>My Profile</li></NavLink>
                                            <NavLink to="/myApplications" className='text-black text-sm p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>My Applications</NavLink>
                                            <NavLink to="/savedJobs"><li className='text-black text-sm  p-2 hover:bg-gray-100 rounded-lg cursor-pointer'>Saved Jobs</li></NavLink>
                                            <li className='text-black text-sm  p-2 hover:bg-gray-100 rounded-lg cursor-pointer' onClick={logoutHandler}>Logout</li>
                                        </ul>
                                    }

                                </div>
                            )
                            :

                            (
                                <div className="flex items-center gap-3">
                                    <NavLink to="/login" className="px-4 py-2 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400  " > Login </NavLink>
                                </div>
                            )
                    }



                </div>
            </nav>
        </div>
    )
}

export default MobileNavbar
