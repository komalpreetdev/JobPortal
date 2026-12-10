import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from "../features/jobs/jobsSlice";
import { FaAngleRight, FaMapLocation } from 'react-icons/fa6';
import { FaMoneyBill } from 'react-icons/fa';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const Jobs = ({ locationFilter, jobType, company, salary }) => {

    const { companyId } = useParams();

    const dispatch = useDispatch();

    const location = useLocation();

    const filteredJobs = location.state?.filterJobs;
 

    const jobDetails = useSelector(state => state.jobs.jobs);

    const jobsToDisplay = (filteredJobs ?? jobDetails).filter((job)=>{
        return !companyId || job.company.id === companyId;
    });

    const filterJobList = jobsToDisplay.filter((item) => {

        const joblocationFilter = !locationFilter || item.location === locationFilter;
        const jobTypeFilter = !jobType || item.type === jobType;
        const jobCompanyFilter = !company || item.company.name === company;

        const jobSalaryFilter = (() => {
            if (!salary) return true;

            const [minSalary, maxSalary] = salary.split("-").map(Number);

            const jobSalary = item.salary.match(/\d+/g)?.map(Number);

            if(!jobSalary || jobSalary.length < 2) return false;

            const [jobMinSalary, jobMaxSalary] = jobSalary;
            
            return jobMinSalary >= minSalary && jobMaxSalary <= maxSalary;

        })();

        return joblocationFilter && jobTypeFilter && jobCompanyFilter && jobSalaryFilter;
    });

    const navigate = useNavigate();

    useEffect(() => {
        dispatch(
            fetchJobs()
        );
    }, [dispatch]);

    const detailsPage = (item) => {
        navigate(`/jobDetails/${item.id}`);
    }




    return (
        <div className='jobs'>
            {

                filterJobList.length > 0 ? (

                    filterJobList.map((item) => {
                        return (
                            <ul key={item.id} className='filterSection shadow md:mr-4 px-5 py-6 bg-white rounded-xl  mb-4'>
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

                                <li className='text-gray-600 text-sm mt-2'>{item.description}</li>

                                <li className="flex items-center justify-end relative cursor-pointer text-black" onClick={() => detailsPage(item)}>View Details <FaAngleRight /></li>
                            </ul>

                        )
                    })
                )
                    :
                    (<p className='text-center text-black text-xl'>No Jobs Found !</p>)
            }

        </div>
    )
}

export default Jobs
