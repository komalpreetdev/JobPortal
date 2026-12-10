import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa';
import { useSelector } from 'react-redux'

const Filter = ({ location, setLocation, jobType, setJobType, company, setCompany, salary, setSalary }) => {


    const jobDetails = useSelector(state => state.jobs.jobs);

    const allLocations = [...new Set(jobDetails.map((item) => item.location))];
    const allCompanies = [...new Set(jobDetails.map((item) => item.company.name))];

    const[filterBar, setFilterBar] = useState(false);

    return (
        <>
            <div>
                <span onClick={()=>setFilterBar(true)} className="md:hidden flex cursor-pointer items-center gap-2 border p-2 rounded-md"><FaBars/>Filters</span>
                <div className={`fixed top-0  w-70 z-9  md:mt-0 md:block filterSection bg-white md:rounded-xl p-5 shadow md:sticky md:top-0 transition duration-300 ${filterBar ? "left-0" : " w-full -left-full" }`}>
                    <div className='flex items-center justify-between pb-4 border-b  border-gray-300'>
                        <h1 className='text-black text-lg font-bold '>All Filters</h1> 
                        <span className='block md:hidden'><FaTimes className='text-black' onClick={()=>setFilterBar(false)}/></span>
                    </div>

                    <div className='h-200 overflow-scroll md:h-full md:overflow-hidden location pt-2'>

                        <h4 className='text-md font-semibold'>Location</h4>
                        <ul className='  mt-2 border-b pb-4 border-gray-300 '>
                            <div>
                                {

                                    allLocations.map((allLocations) => {

                                        return (


                                            <li key={allLocations}>
                                                <input name="location" onChange={(event) => setLocation(event.target.value)} type="radio" id={allLocations} value={allLocations} />
                                                <label htmlFor={allLocations} className='cursor-pointer'> {allLocations}</label>
                                            </li>


                                        )
                                    })
                                }
                            </div>

                        </ul>

                        <h4 className='text-md font-semibold mt-4'>Job Type</h4>

                        <ul className='mt-2 border-b pb-4 border-gray-300' id='locationUl'>

                            <li>
                                <input type="radio" onChange={(event) => setJobType(event.target.value)} id='fullTime' name='jobType' value="Full-Time" />
                                <label htmlFor="fullTime" className='cursor-pointer'> Full Time</label><br />

                                <input type="radio" id='partTime' onChange={(event) => setJobType(event.target.value)} name='jobType' value="Part-Time" />
                                <label htmlFor="partTime" className='cursor-pointer'> Part Time</label>

                            </li>

                        </ul>

                        <h4 className='text-md font-semibold mt-4'>Company</h4>
                        <ul className='mt-2  border-b pb-4 border-gray-300'>
                            <div >
                                {

                                    allCompanies.map((allCompanies) => {

                                        return (
                                            <li key={allCompanies}>
                                                <input type="radio" onChange={(event) => setCompany(event.target.value)} id={allCompanies} name='companies' value={allCompanies} />
                                                <label htmlFor={allCompanies} className='cursor-pointer'> {allCompanies}</label><br />
                                            </li>
                                        )
                                    })
                                }
                            </div>

                        </ul>

                        <h4 className='text-md font-semibold mt-4'>Salary</h4>
                        <ul className='mt-2  border-b pb-4 border-gray-300'>
                            <li>
                                <input type="radio" id='slab1' onChange={(event) => setSalary(event.target.value)} name='salary' value="5-10" />
                                <label htmlFor="slab1" className='cursor-pointer'> 5-10 Lakh</label><br />
                                <input type="radio" id='slab2' onChange={(event) => setSalary(event.target.value)} name='salary' value="10-15" />
                                <label htmlFor="slab2" className='cursor-pointer' > 10-15 Lakh</label><br />
                                <input type="radio" id='slab3' onChange={(event) => setSalary(event.target.value)} name='salary' value="15-20" />
                                <label htmlFor="slab3" className='cursor-pointer' > 15-20 Lakh</label><br />
                                <input type="radio" id='slab4' onChange={(event) => setSalary(event.target.value)} name='salary' value="20-25" />
                                <label htmlFor="slab4" className='cursor-pointer' > 20-25 Lakh</label><br />
                                <input type="radio" id='slab5' onChange={(event) => setSalary(event.target.value)} name='salary' value="25-30" />
                                <label htmlFor="slab5" className='cursor-pointer' > 25-30 Lakh</label><br />
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Filter
