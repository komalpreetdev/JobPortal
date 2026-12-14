import React, { useEffect, useState } from 'react'
import { FaCalendar, FaMapLocation, FaMoneyBill } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from '../features/jobs/jobsSlice';
import { useNavigate } from 'react-router-dom';
import ViewApplication from '../popups/ViewApplication';
import noData from "../assets/no-data.png";

const MyApplications = () => {


    const navigate = useNavigate();

    const [applicationPopup, setApplicationPopup] = useState(null);

    const dispatch = useDispatch();

    const applicationDetails = useSelector((state) => state.application.submit);

    const jobs = useSelector((state) => state.jobs.jobs);


    useEffect(() => {
        if (jobs.length === 0) {
            dispatch(fetchJobs());
        }
    }, [dispatch, jobs.length]);

    const onClose = () => {
        setApplicationPopup(null);
    }



    return (
        <>
            <div className='myApplications p-5 '>

                <h1 className="mb-6 text-2xl font-semibold">My Applications</h1>

                {
                    applicationDetails.length === 0 ?
                        (

                            <div className="flex flex-col items-center justify-center py-10">
                                <img
                                    src={noData}
                                    alt="No Data Found"
                                    className="w-full max-w-md object-contain"
                                />
                            </div>

                        )
                        :
                        (
                            <div className='gap-4 grid md:grid-cols-2 lg:grid-cols-3'>

                                {
                                    applicationDetails.map((application) => {

                                        const job = jobs.find(
                                            (item) => item.id === application.jobId
                                        )


                                        if (!job) return null;

                                        const viewJob = () => {
                                            navigate(`/jobDetails/${application.jobId}`);
                                        }




                                        return (


                                            <ul key={application.id} className='filterSection shadow px-5 py-6 bg-white rounded-xl mb-4'>

                                                <li className=' flex items-center justify-between mb-4'>
                                                    <div>
                                                        <p className=' text-black text-[18px] font-semibold'>{job.title}</p>
                                                        <p className='mb-4 font-semibold text-sm text-gray-600'> {job.company.name}</p>
                                                    </div>

                                                    <img src={job.company.logo} />
                                                </li>

                                                <li className='flex items-center  gap-2 pb-2 grid grid-cols-2'>

                                                    <div className='flex items-center gap-2 text-gray-600 text-sm'>
                                                        <FaMapLocation /> {job.location}
                                                    </div>

                                                    <div className='flex items-center justify-end gap-2 text-gray-600 text-sm'>
                                                        <FaMoneyBill /> {job.salary}
                                                    </div>

                                                    <div className='flex items-center gap-2 text-gray-600 text-sm'>
                                                        <FaCalendar /> {new Date(application.appliedAt).toLocaleDateString('en-IN')}
                                                    </div>

                                                    <div className=' flex items-center justify-end gap-2 '>
                                                        <span className='bg-amber-500 text-white text-sm p-1 rounded '>{application.status}</span>
                                                    </div>

                                                </li>

                                                <div className='flex justify-between'>
                                                    <button onClick={viewJob} className="cursor-pointer px-4 py-1 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400 mt-3 ">View Job</button>
                                                    <button onClick={() => setApplicationPopup(application)} className="cursor-pointer px-4 py-1 bg-emerald-300  text-slate-900 rounded-lg hover:bg-emerald-400 mt-3 ">View Application</button>
                                                </div>

                                            </ul>
                                        )
                                    })
                                }

                            </div>
                        )
                }

            </div >

            {
                applicationPopup &&
                (
                    <ViewApplication onClose={onClose} applicationDetails={applicationPopup} jobs={jobs} />
                )
            }
        </>
    )
}

export default MyApplications
