import React, { useEffect, useState } from 'react'
import searchBackImg from '../assets/home-back.png'
import Search from '../components/Search'
import Footer from '../components/Footer'
import { FaBagShopping, FaFileCircleCheck, FaMapLocation } from 'react-icons/fa6';
import { FaAngleRight, FaBuilding, FaHeart, FaMoneyBill, FaRocket, FaSearch, FaUser, FaUsers } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobs } from "../features/jobs/jobsSlice";
import { NavLink, useNavigate } from 'react-router-dom';
import CarouselModule from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
const Carousel = CarouselModule.default || CarouselModule;
const Home = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const jobDetails = useSelector(state => state.jobs.jobs);


  const totalJobs = jobDetails.length;

  const totalCompanies = new Set(
    jobDetails.map((item) => item.company.name)
  ).size;

  const users = useSelector((state) => state.user.registeredUser);

  const CandidatesCount = users.length;

  const featuredJobs = jobDetails.slice(0, 6);

  const detailsPage = (item) => {
    navigate(`/jobDetails/${item.id}`);
  }

  useEffect(() => {
    dispatch(
      fetchJobs()
    );
  }, [dispatch]);

  const responsive = {

     bigDesktop: {
      breakpoint: { max: 3000, min: 1200 },
      items: 4,
      slidesToSlide: 1
    },

    desktop: {
      breakpoint: { max: 1200, min: 1024 },
      items: 3,
      slidesToSlide: 1
    },

    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
      slidesToSlide: 1
    },

    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1
    }
  };

  const checkCompanyJob = (item) => {
    navigate(`/AllJobs/${item.company.id}`);

  }





  return (
    <>
      <div className='topHomeBar relative searchBar bg-cover bg-center bg-no-repeat  py-20  flex items-center justify-center' style={{ backgroundImage: `url(${searchBackImg})` }} >
        <span className='absolute top-0 left-0 w-full h-full bg-black opacity-80'></span>

        <div className="homeSearchbar text-center z-10 relative">
          <h1 className='text-white font-bold  text-4xl sm:text-4xl md:text-4xl lg:text-6xl pb-4'>Discover Your Next Opportunity.</h1>
          <p className='text-white text-sm font-medium px-2 mt-2'>Explore meaningful opportunities and find the right path for your career.</p>

          {/* .............search bar here................... */}

          <Search />

          <ul className="statsSection flex flex-col sm:flex-row items-center justify-around mt-15 w-full sm:w-120 md:w-175 lg:w-175 mx-auto">
            <li className='pb-6  flex-none sm:flex-none md:flex lg:flex items-center  gap-2'style={{textAlign:'-webkit-center'}}>
              <div className='w-fit shrink-0 rounded-full p-5 bg-emerald-300 mb-2' ><FaBagShopping className=' text-slate-900' /></div>
              <div className='text-white  sm:text-center md:text-left lg:text-left font-bold   '>{totalJobs}
                <p className='text-gray-400 text-sm font-medium'>Jobs</p>
              </div>

            </li>

            <li className='pb-6 flex-none sm:flex-none md:flex lg:flex  items-center gap-2' style={{textAlign:'-webkit-center'}}>
              <div className='w-fit shrink-0 rounded-full p-5 bg-emerald-300 mb-2'><FaUser className='text-slate-900' /></div>
              <div className='text-white sm:text-center md:text-left lg:text-left font-bold   '>{CandidatesCount}
                <p className='text-gray-400 text-sm font-medium'>Candidates</p>
              </div>

            </li>

            <li className='pb-6 flex-none sm:flex-none md:flex lg:flex  items-center gap-2' style={{textAlign:'-webkit-center'}}>
              <div className='w-fit shrink-0 rounded-full p-5 bg-emerald-300 mb-2' ><FaBuilding className='text-slate-900' /></div>
              <div className='text-white sm:text-center md:text-left lg:text-left font-bold   '>{totalCompanies}
                <p className='text-gray-400 text-sm font-medium'>Companies</p>
              </div>

            </li>
          </ul>
        </div>
      </div>

      <div className='featuredJobs my-10'>
        <h4 className='text-center text-black font-semibold text-2xl mb-5'>Featured Jobs</h4>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 mx-4 sm:mx-8 lg:mx-20 p-5 items-start'>

          {
            featuredJobs.map((item) => {
              return (
                <ul key={item.id} className='filterSection shadow mr-4 px-5 py-4 bg-white rounded-xl  mb-4'>

                  <li className=' flex items-center justify-between mb-4'>
                    <div>
                      <p className=' text-black text-[18px] font-semibold'>{item.title}</p>
                      <p className='mb-4 font-semibold text-sm text-gray-600'>{item.company.name}</p>
                    </div>

                    <img src={item.company.logo} />
                  </li>

                  <li className='flex items-center gap-2 pb-2'>
                    <div className='flex items-center gap-2 text-gray-600 text-sm'>
                      <FaMapLocation /> {item.location}
                    </div>
                    <div className='flex items-center gap-2 pl-4 text-gray-600 text-sm'>
                      <FaMoneyBill /> {item.salary}
                    </div>
                  </li>

                  <li className='text-gray-600 text-sm mt-2 mb-4 line-clamp-3'>{item.description}</li>

                  <li className="flex items-center justify-end relative cursor-pointer text-black" onClick={() => detailsPage(item)}>View Details <FaAngleRight /></li>
                </ul>

              )
            })
          }
        </div>

        <div className='text-center'>
          <NavLink to="/AllJobs" className="px-4 py-2 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400  ">View All Jobs</NavLink>
        </div>
      </div>



      <div className='bg-linear-to-r from-emerald-500 to-black pt-10 pb-15 px-10 sm:px-10 md:px-25 lg-px-25 '>

        <h4 className='text-center text-white font-semibold text-2xl mb-10'>Why Choose Us ?</h4>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5'>

          <ul className='flex items-center border border-black gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaSearch /></li>
            <li className='text-black'>
              <p className='font-semibold'>Easy Job Search</p>
              <span className='text-sm '>Find relevant job opportunities quickly with our simple search and filtering options.</span>
            </li>
          </ul>

          <ul className='flex items-center border border-black  gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaBuilding /></li>
            <li className='text-black'>
              <p className='font-semibold'>Trusted Companies</p>
              <span className='text-sm '>Explore job opportunities from leading companies across different industries.</span>
            </li>
          </ul>

          <ul className='flex items-center border border-black  gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaHeart /></li>
            <li className='text-black'>
              <p className='font-semibold'>Save Your Favourite Jobs</p>
              <span className='text-sm '>Save interesting job listings and access them whenever you want.</span>
            </li>
          </ul>

          <ul className='flex items-center border border-black  gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaRocket /></li>
            <li className='text-black'>
              <p className='font-semibold'>Wide Range of Opportunities</p>
              <span className='text-sm '>Discover opportunities across various roles, industries, and experience levels.</span>
            </li>
          </ul>

          <ul className='flex items-center border border-black  gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaFileCircleCheck /></li>
            <li className='text-black'>
              <p className='font-semibold'>Easy Application Process</p>
              <span className='text-sm '>Apply for your desired positions with a simple and user-friendly application process.</span>
            </li>
          </ul>

          <ul className='flex items-center border border-black  gap-5 pr-3 bg-emerald-300 p-2 rounded-xl'>
            <li className='text-black text-3xl pl-3'><FaUsers /></li>
            <li className='text-black'>
              <p className='font-semibold'>User-Friendly Experience</p>
              <span className='text-sm '>Enjoy a clean, responsive, and easy-to-navigate platform.</span>
            </li>
          </ul>


        </div>

      </div>


      <div className="mb-10 mt-10 mx-20">

        <h4 className='text-center text-black font-semibold text-2xl mb-10'>Featured Companies</h4>


        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          arrows={false}
          showDots={false}
          swipeable={true}
          draggable={true}
          itemClass="px-3"
        >


          {
            featuredJobs.map((item) => {
              const jobCount = jobDetails.filter((job) =>
                job.company.name === item.company.name
              ).length;
              return (

                <div className=' m-2'>
                  <ul key={item.id} className='shadow bg-white text-center  rounded-lg p-3'>
                    <li className='inline-block my-2'><img src={item.company.logo} /></li>
                    <li><p className='font-semibold text-xl'>{item.company.name} </p></li>
                    <li><span className='mt-2 text-sm line-clamp-2'>{item.company.description}</span></li>
                    <li><button onClick={() => checkCompanyJob(item)} className='cursor-pointer bg-emerald-300 p-2 mt-4 text-sm text-slate-900 rounded-lg hover:bg-emerald-400 '>{jobCount} Jobs</button></li>
                  </ul>
                </div>


              )
            })
          }


        </Carousel>


        <div className='text-center mt-8'>
          <NavLink to="/Companies" className="px-4 py-2 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400  ">View All Companies</NavLink>
        </div>

      </div>

      <Footer/>


    </>
  )
}

export default Home
