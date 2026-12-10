import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from '../features/jobs/jobsSlice';
import { useNavigate } from 'react-router-dom';

const Companies = () => {

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const jobDetails = useSelector(state => state.jobs.jobs);

    useEffect(() => {
        dispatch(fetchJobs());
    }, [dispatch]);

    const checkCompanyJob =(item)=>{
        navigate(`/AllJobs/${item.company.id}`); 
        
    }

    return (
        <>
            <div className='mt-8'>

                <h4 className='text-center text-3xl text-black font-bold mt-10'>Companies</h4>
                <p className='text-center text-md text-black font-normal mt-2 mb-8'>work for the best companies in the world</p>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 m-5'>

                    {
                        jobDetails.map((item) => {
                            const jobCount = jobDetails.filter((job) =>
                                job.company.name === item.company.name
                            ).length;
                            return (
                                <div className=' m-2'>
                                    <ul key={item.id} className='shadow bg-white text-center  rounded-lg p-3'>
                                        <li className='inline-block my-2'><img src={item.company.logo} /></li>
                                        <li><p className='font-semibold text-xl'>{item.company.name} </p></li>
                                        <li><span className='mt-2 text-sm line-clamp-2'>{item.company.description}</span></li>
                                        <li><button onClick={()=>checkCompanyJob(item)} className='cursor-pointer bg-emerald-300 p-2 mt-4 text-sm text-slate-900 rounded-lg hover:bg-emerald-400 '>{jobCount} Jobs</button></li>
                                    </ul>
                                </div>
                            )
                        })
                    }

                </div>


            </div>
        </>
    )
}

export default Companies
