import React, { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features/auth/authSlice";

const EditProfile = ({ onClose }) => {

    const dispatch = useDispatch();

    const user = useSelector((state) => state.user.user);

    const [editName, setEditName] = useState(user.name);
    const [editEmail, setEditEmail] = useState(user.email);
    const [editProfilePhoto, setEditProfilePhoto] = useState(user.profilePhoto);

    const profileUpdate = (event) => {

        event.preventDefault();

        dispatch(
            updateProfile(
                {
                    name: editName,
                    email: editEmail,
                    profilePhoto: editProfilePhoto,
                }
            )
        );

        onClose();
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
            <div className="relative w-100 rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>

                <button onClick={onClose} className="absolute right-5 top-5 text-gray-500 hover:text-black">
                    <FaTimes size={20} className="cursor-pointer" />
                </button>

                <h2 className="text-xl font-semibold text-gray-800 mb-6">
                    Edit Profile
                </h2>

                {
                    user && (

                        <form onSubmit={profileUpdate}>
                            <div className='relative mb-4 profilePhoto h-18 w-18 m-auto rounded-full border-red-50 border-2'>
                                <img src={editProfilePhoto} className='rounded-full h-18 w-18 object-cover' />
                                <FaPlus className='text-white border-2 border-white bg-black rounded-full h-5 w-5 p-1 absolute right-0 bottom-0' />
                                <input type='file' accept="image/*" onChange={(event) => {
                                    const file = event.target.files[0];
                                    if (file) {
                                        setEditProfilePhoto(URL.createObjectURL(file));
                                    }
                                }}
                                    className=' cursor-pointer inset-0 absolute h-full w-full opacity-0'
                                />
                            </div>

                            <label className='text-white text-sm'>Full Name</label><br />
                            <input type='text' value={editName} onChange={(event) => setEditName(event.target.value)} placeholder='enter name' className='placeholder:text-black w-full h-10 mt-1 mb-4 text-black border text-sm pl-2 bg-white' /><br />

                            <label className='text-white text-sm'>Email</label><br />
                            <input type='email' value={editEmail} onChange={(event) => setEditEmail(event.target.value)} placeholder='enter email' className='placeholder:text-black w-full  h-10 mt-1 mb-4 text-black border text-sm pl-2 bg-white' /><br />

                            <div className='text-center'>
                                <button type='submit' className='relative overflow-hidden  bg-emerald-300  text-slate-900  hover:bg-emerald-400 w-full h-10 px-5 cursor-pointer mt-2'>
                                    <span className='relative z-10 text-slate-900'>Update</span>
                                </button>
                            </div>

                        </form>
                    )


                }

            </div>
        </div>
    );
};

export default EditProfile;
