import React from 'react'
import { FaAngleRight, FaMapLocation, FaMoneyBill } from 'react-icons/fa6';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import noData from "../assets/no-data.png";

const SavedJobs = () => {

    const navigate = useNavigate();

    const savedJobData = useSelector((state) => state.savedJobs.savedJobs);


    const detailsPage = (job) => {
        navigate(`/jobDetails/${job.id}`);
    }

    return (
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-semibold">Saved Jobs</h1>
            {
                savedJobData.length === 0 ?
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
                        <div className='grid  md:grid-cols-2 lg:grid-cols-3'>
                            {
                                savedJobData.map((job) => (
                                    <ul key={job.id} className='filterSection shadow mr-4 px-5 py-6 bg-white rounded-xl  mb-4'>
                                        <li className=' flex items-center justify-between mb-4'>
                                            <div>
                                                <p className=' text-black text-[18px] font-semibold'>{job.title}</p>
                                                <p className='mb-4 font-semibold text-sm text-gray-600'>{job.company.name}</p>
                                            </div>

                                            <img src={job.company.logo} />
                                        </li>

                                        <li className='flex items-center gap-2 pb-2'>
                                            <div className='flex items-center gap-2 text-gray-600 text-sm'>
                                                <FaMapLocation /> {job.location}
                                            </div>
                                            <div className='flex items-center gap-2 pl-4 text-gray-600 text-sm'>
                                                <FaMoneyBill /> {job.salary}
                                            </div>
                                        </li>

                                        <li className='text-gray-600 text-sm mt-2'>{job.description}</li>

                                        <li className="flex items-center justify-end relative cursor-pointer text-black" onClick={() => detailsPage(job)}>View Details <FaAngleRight /></li>
                                    </ul>
                                ))}
                        </div>
                    )

            }

        </div>
    )
}

export default SavedJobs
