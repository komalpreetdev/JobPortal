import React, { useState } from 'react'
import { FaEdit, FaUser } from 'react-icons/fa'

import userImg from '../assets/user.png'
import EditProfile from '../popups/EditProfile'
import { useSelector } from 'react-redux'
const MyProfile = () => {

    const user = useSelector((state)=> state.user.user);

    const [isEditOpen, setIsEditOpen] = useState(false);

    const onClose = () => {
        setIsEditOpen(false);
    }
    return (
        <>

            <div className=' p-5 bg-gray-200  w-90 md:w-100 lg:w-200 absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] m-auto rounded-xl'>
                <div className='flex items-center justify-between'>
                    <h2 className=' text-black flex gap-2 items-center text-md md:text-xl font-semibold'><FaUser /> Profile Information</h2>
                    <button onClick={() => setIsEditOpen(true)} className='px-4 cursor-pointer py-2 gap-1 border flex items-center  text-slate-900 rounded-lg  '><FaEdit /> Edit Profile</button>
                </div>

                {
                    user&& (
                <div className='editProfileDetails   mt-8 grid  grid-cols-1  lg:grid-cols-[30%_70%] xl:grid-cols-[30%_70%]'>
                    <div className='text-center  lg:border-r-1 '>
                        <img src={user.profilePhoto} className='w-40 m-auto h-40 rounded-full border ' />
                        <p className='text-black text-md font-semibold mt-2'>Kamalpreet Singh</p>
                    </div>

                    <div className='p-4'>
                        <label className='text-sm font-bold'>Full Name</label>
                        <p>{user.name}</p><br />

                        <label className='text-sm font-bold'>Email</label>
                        <p>{user.email}</p>

                    </div>
                </div>
                )
                }

                

            </div>
            {isEditOpen && (
                    <EditProfile onClose={onClose} />
                )}
        </>
    )
}

export default MyProfile
