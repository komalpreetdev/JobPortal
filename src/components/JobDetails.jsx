import React, { useEffect } from 'react'

import { FaEnvelope, FaHeart, FaMapLocation, FaMoneyBill, FaPhone, FaSuitcase } from 'react-icons/fa6';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { fetchJobs } from '../features/jobs/jobsSlice';
import { saveJob, removeSavedJob } from '../features/savedJobs/savedSlice';
const JobDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const jobs = useSelector(state => state.jobs.jobs);

    const user = useSelector((state) => state.user.user);

    const applications = useSelector((state) => state.application.submit);

    const savedJobs = useSelector((state) => state.savedJobs.savedJobs);

    useEffect(() => {
        if (jobs.length === 0) {
            dispatch(fetchJobs());
        }
    }, [dispatch, jobs.length]);

    const jobFullDetails = jobs.find((item) => item.id === id);

    const isApplied = applications.some(
        (applications) => applications.jobId === jobFullDetails?.id &&
            applications.userId === user?.id
    )


    const saveJobs = () => {

        if (!user) {
            navigate('/login',
                {

                    state: { from: `/jobDetails/${jobFullDetails.id}` }

                }
            );
            return;
        }

        if (isSaved) {
            dispatch(removeSavedJob(jobFullDetails.id));
        } else {
            dispatch(saveJob(jobFullDetails));
        }

        navigate(`/jobDetails/${jobFullDetails.id}`);

    }

    const isSaved = savedJobs.some(
        (job) => job.id === jobFullDetails?.id
    )

    const applyHandler = () => {

        if (!user) {
            navigate('/login', {

                state: { from: `/application/${jobFullDetails.id}` }

            });
            return;
        }

        navigate(`/Application/${jobFullDetails.id}`);

    }

    return (
        <div className='jobDetails'>
            <div className=' mt-4 m-5 bg-white rounded-xl p-5 shadow '>

                {
                    jobFullDetails && (

                        <div>

                            <ul className='filterSection shadow md:mr-4 px-5 py-6 bg-white rounded-xl  mb-4'>
                                <li className='font-semibold text-black text-[18px]'>{jobFullDetails.title}</li>
                                <li className='mb-4 font-semibold text-sm text-gray-600'>{jobFullDetails.company.name}</li>
                                <li className='flex items-center gap-2 pb-2'>

                                    <div className='flex-none md:flex items-center gap-2  text-gray-600 text-sm' style={{textAlign : "-webkit-center"}}>
                                        <FaSuitcase /> {jobFullDetails.type}
                                    </div>

                                    <div className='flex-none md:flex items-center gap-2 pl-4 text-gray-600 text-sm' style={{textAlign : "-webkit-center"}}>
                                        <FaMapLocation /> {jobFullDetails.location}
                                    </div>
                                    <div className='flex-none md:flex items-center gap-2 pl-4 text-gray-600 text-sm' style={{textAlign : "-webkit-center"}}>
                                        <FaMoneyBill /> {jobFullDetails.salary}
                                    </div>
                                </li>


                                <li className="border-t pt-4 border-gray-300 flex items-center justify-center md:justify-end relative cursor-pointer mt-5 text-black">
                                    <div className="flex items-center gap-3">
                                        <button onClick={saveJobs} className="cursor-pointer flex items-center px-4 py-2 group  border-black border rounded-lg "><FaHeart className={` mr-2 ${isSaved ? "text-red-500" : "text-black"}`} /> {isSaved ? "Saved" : "Save"} </button>
                                        <button onClick={applyHandler} disabled={isApplied} className={`px-4 py-2 rounded-lg text-slate-900  ${isApplied ? "cursor-not-allowed bg-gray-300 " : "bg-emerald-300   hover:bg-emerald-400 cursor-pointer"}`}>
                                            {
                                                isApplied ? "Applied" : "Apply"
                                            }
                                        </button>
                                    </div>
                                </li>
                            </ul>

                            <ul className='filterSection  shadow mr-4 px-5 py-6 bg-white rounded-xl  mb-4'>
                                <li className='font-semibold text-black text-[18px]'>Job Description</li>

                                <li className='text-gray-600 text-sm mt-2'>{jobFullDetails.description}</li>


                                <li className='mt-4'><span className='font-semibold'>About Company :</span></li>

                                <li className='text-gray-600 text-sm mt-2'>{jobFullDetails.company.description}</li>


                            </ul>
                        </div>

                    )

                }

            </div>

        </div>
    )
}

export default JobDetails
