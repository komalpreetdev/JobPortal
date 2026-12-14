import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from "../features/auth/authSlice";
import handshake from "../assets/handshake.png";
import userImg from "../assets/user.png";
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
const Login = () => {

  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registeredUser = useSelector((state) => state.user.registeredUser);

  const navigate = useNavigate();

  const location = useLocation();

  const redirectPath = location.state?.from || "/";

  const submitHandler = (event) => {

    event.preventDefault();

    const user = registeredUser.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    )

    if (!email || !password) {
      alert("please fill all the fields");
      return;
    }

    if (!user) {
      alert("email not exists");
      return;
    }





    if (user.password !== password) {
      alert("incorrect password");
      return;
    }



    dispatch(
      loginUser(
        {
          id: user.id,
          name: user.name,
          email: user.email,
          profilePhoto: user.profilePhoto
        }

      )
    );

    navigate(redirectPath, { replace: true });

  };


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

        <div className=' lg:flex h-screen'>
          <div className='h-screen lg:h-auto relative loginLeft flex-1 flex pt-25 justify-center bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${handshake})` }}>
            <div className='innerLoginText text-center hidden lg:block'>
              <h6 className='text-white text-sm mb-2 z-1 relative'>Find Your Dream Job</h6>
              <h2 className='text-white text-3xl font-bold z-1 relative leading-10'>Join Quality Contracts<br /> and Get Hired</h2>
            </div>
            <span className='absolute bg-black left-0 top-0 w-full h-full opacity-50'></span>
          </div>
          <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:static lg:translate-x-0 lg:translate-y-0 loginForm bg-linear-to-br from-[#0F172A] via-[#123B5D] to-[#0F766E] flex-1 flex items-center justify-center'>

            <div className='form-div'>

              <form onSubmit={submitHandler} className=' p-5 lg:px-0 loginForm py-10 mx-auto w-90 lg:w-100'>

                <div class="text-2xl font-bold text-center text-white pb-10 lg:hidden"> JobPortal</div>

                <h2 className=' text-white text-xl mb-2 font-semibold'>Login</h2>

                <p className='text-white text-sm mb-8' >Login to your account using your email and start searching your dream job!</p>


                <label className='text-white text-sm'>Email</label><br />
                <input type='mail' value={email} onChange={(event) => setEmail(event.target.value)} placeholder='enter email' className='placeholder:text-black w-full mt-1 h-10 mb-4 text-black  text-sm pl-2 bg-white' /><br />


                <label className='text-white text-sm'>Password</label><br />
                <input type='password' value={password} onChange={(event) => setPassword(event.target.value)} placeholder='enter password' className='placeholder:text-black w-full h-10 mt-1 mb-4 text-black  text-sm pl-2 bg-white' /><br />


                <div className='text-center'>
                  <button className='relative overflow-hidden group bg-emerald-300 w-full h-10 px-5 cursor-pointer text-white mt-2'>
                    <span className='relative z-10 text-slate-900'>Submit</span>
                    <span className='absolute bg-emerald-400 w-0 left-0 inset-y-0  hover:bg-emerald-400  transition-all duration-500 group-hover:w-full'></span>
                  </button>

                  <p className="mt-2 text-white">Don't have an account? <NavLink to="/register" className="text-emerald-300  hover:text-emerald-400">Register</NavLink></p>
                </div>

              </form>
            </div>
          </div>

        </div>



      </div>
    </>
  )
}

export default Login
