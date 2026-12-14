import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from "../features/auth/authSlice";
import handshake from "../assets/handshake.png";
import { NavLink } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import userImg from "../assets/user.png";

const Register = () => {

  const [profile, setProfile] = useState(userImg);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useDispatch();

  const registeredData = useSelector((state) => state.user.registeredUser);




  const registerSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      alert("Please fill all the fields");
      return;
    }


    if (password !== confirmPassword) {
      alert("password is not matching");
      return;
    }

    const emailExist = registeredData.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExist) {
      alert("email already exists");
      return;
    }

    dispatch(
      registerUser(
        {
          id: Date.now(),
          name,
          email,
          password,
          profilePhoto: profile,
        })

    );

    alert("user registered successfully");

    setProfile(userImg);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

  }

  return (
    <>
      <style>
        {`
          nav{
            display:none;
          }
            footer
      {
          display: none;
      }
        `}
      </style>
      <div>

        <div className='lg:flex h-screen'>
          <div className='h-screen lg:h-auto relative loginLeft flex-1 flex pt-25 justify-center bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${handshake})` }}>
            <div className='innerLoginText text-center hidden lg:block'>
              <h6 className='text-white text-sm mb-2 z-1 relative'>Create Your Account</h6>
              <h2 className='text-white text-3xl font-bold z-1 relative leading-10'>Start Your Career<br /> Journey</h2>
              <p className='text-white text-sm mt-4 z-1 relative'>Join our platform and ger access to thousand <br /> of job opportunities. Build your future with us!</p>
            </div>
            <span className='absolute bg-black left-0 top-0 w-full h-full opacity-50'></span>
          </div>
          <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:static lg:translate-x-0 lg:translate-y-0 loginForm bg-linear-to-br from-[#0F172A] via-[#123B5D] to-[#0F766E] flex-1 flex items-center justify-center'>


            <div className='form-div'>

              <form onSubmit={registerSubmit} className='p-5 lg:px-0 loginForm py-10 lg:py-0 mx-auto w-90 lg:w-100'>

                <div class="text-2xl font-bold text-center text-white pb-10 lg:hidden"> JobPortal</div>

                <h2 className=' text-white text-xl mb-2 font-semibold'>Register</h2>

                <p className='text-white text-sm mb-4' >Create your account and take the first step towards your dream job!</p>


                <div className='relative  mb-4 profilePhoto h-18 w-18 m-auto rounded-full border-red-50 border-2'>
                  <img src={profile} className='rounded-full h-17 w-17 object-cover' />
                  <FaPlus className='text-white border-2 border-white bg-black rounded-full h-5 w-5 p-1 absolute right-0 bottom-0' />
                  <input type='file'
                    onChange={(event) => {
                      const file = event.target.files[0];
                      if (file) {
                        setProfile(URL.createObjectURL(file));
                      }
                    }}
                    className='cursor-pointer inset-0 absolute h-full w-full opacity-0'
                  />
                </div>

                <label className='text-white text-sm'>Full Name</label><br />
                <input type='text' value={name} onChange={(event) => setName(event.target.value)} placeholder='enter name' className='placeholder:text-black w-full h-10 mt-1 mb-4 text-black  text-sm pl-2 bg-white' /><br />

                <label className='text-white text-sm'>Email</label><br />
                <input type='email' value={email} onChange={(event) => setEmail(event.target.value)} placeholder='enter email' className='placeholder:text-black w-full  h-10 mt-1 mb-4 text-black  text-sm pl-2 bg-white' /><br />

                <div className='grid grid-cols-2 gap-2'>

                  <div>
                    <label className='text-white text-sm'>Password</label><br />
                    <input type='password' value={password} onChange={(event) => setPassword(event.target.value)} placeholder='enter your password' className='placeholder:text-black w-full mt-1 h-10 mb-4 text-black  text-sm pl-2 bg-white' /><br />
                  </div>

                  <div>
                    <label className='text-white text-sm'>Confirm Password</label><br />
                    <input type='password' value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder='confirm password' className='placeholder:text-black w-full mt-1 h-10 mb-4 text-black  text-sm pl-2 bg-white' /><br />
                  </div>

                </div>

                <div className='text-center'>
                  <button type='submit' className='relative overflow-hidden group bg-emerald-300 w-full h-10 px-5 cursor-pointer text-white mt-2'>
                    <span className='relative z-10 text-slate-900'>Create Account</span>
                    <span className='absolute bg-emerald-400 w-0 left-0 inset-y-0  hover:bg-emerald-400  transition-all duration-500 group-hover:w-full'></span>
                  </button>

                  <p className="mt-2 text-white">Already have an account? <NavLink to="/login" className="text-emerald-300  hover:text-emerald-400">Login</NavLink></p>

                </div>

              </form>
            </div>
          </div>

        </div>



      </div>
    </>
  )
}

export default Register
