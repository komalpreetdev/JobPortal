import React, { useState } from 'react'
import Filter from '../components/Filter'
import Jobs from '../components/Jobs'

const AllJobs = () => {

  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [company, setCompany] = useState("");
  const [salary, setSalary] = useState("");

  return (
    <>
      <div className='filter&Jobs relative grid md:grid-cols-[30%_70%] lg:grid-cols-[20%_80%] gap-5 p-5 items-start'>

        <Filter location={location} setLocation={setLocation} jobType={jobType} setJobType={setJobType} company={company} setCompany={setCompany} salary={salary} setSalary={setSalary} />

        <Jobs locationFilter={location} jobType={jobType} company={company} salary={salary} />

      </div>
    </>
  )
}

export default AllJobs
