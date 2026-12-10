import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { submitForm } from '../features/applications/applySlice';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchJobs } from '../features/jobs/jobsSlice';

const Application = () => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [resume, setResume] = useState('');
    const [coverLetter, setCoverLetter] = useState('');

    const { id } = useParams();

    const user = useSelector((state) => state.user.user);

    const jobs = useSelector((state) => state.jobs.jobs);


    useEffect(() => {
        if (jobs.length === 0) {
            dispatch(fetchJobs());
        }
    }, [dispatch, jobs.length]);

    const job = jobs.find(
        (item) => item.id === (id)
    );


    const handleSubmit = (event) => {

        event.preventDefault();

        if(!fullName || !email || !phone || !resume || !coverLetter){
            alert("please fill all the fields");
            return;
        }

        dispatch(
            submitForm({
                id: Date.now(),
                userId: user.id,
                jobId: job.id,
                fullName: fullName,
                email,
                phone,
                resume,
                coverLetter,
                appliedAt:new Date().toISOString(),
                status : "pending"
            })
        );

        alert('Application submitted successfully!');
        console.log(fullName, email, phone, resume, coverLetter);

        setFullName('');
        setEmail('');
        setPhone('');
        setResume('');
        setCoverLetter('');

        navigate(`/jobDetails/${id}`);

    }

    return (
        <>
            <div className='applicationForm'>

                <h1 className="my-8 text-2xl text-center font-semibold">Application Form</h1>

                <form onSubmit={handleSubmit} className='max-w-85 md:max-w-150 my-10 p-5 m-auto bg-gray-300 shadow rounded-2xl'>

                    <label>Full Name:</label><br />
                    <input value={fullName} onChange={(event) => setFullName(event.target.value)} type="text" className='placeholder:text-black  rounded-md w-full mt-2 h-10 mb-4 text-black  text-md pl-2 bg-white' placeholder='enter name' /><br />


                    <label>Email:</label><br />
                    <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" className='placeholder:text-black  rounded-md w-full mt-2 h-10 mb-4 text-black  text-md pl-2 bg-white' placeholder='enter email' /><br />


                    <label>Phone:</label><br />
                    <input value={phone} onChange={(event) => setPhone(event.target.value)} type="phone" className='placeholder:text-black rounded-md w-full mt-2 h-10 mb-4 text-black  text-md pl-2 bg-white' placeholder='enter phone' /><br />


                    <label>Resume:</label><br />
                    <input accept=".pdf,.doc,.docx" onChange={(event) => setResume(event.target.files[0]?.name || '')} type="file" className='mb-4 cursor-pointer w-full mt-2 rounded-lg border border-gray-400 p-2 text-sm text-gray-700' /><br />


                    <label>Cover Letter:</label><br />
                    <textarea value={coverLetter} onChange={(event) => setCoverLetter(event.target.value)} type="text" className='placeholder:text-black   h-32 rounded-md w-full mt-2 mb-4 text-black  text-md pl-2 bg-white' placeholder=''></textarea><br />


                    <div className='text-center'>
                        <button type="submit" className="relative max-w-50 rounded-md overflow-hidden group bg-emerald-300 w-full h-10 px-5 cursor-pointer text-white mt-2"><span className="relative z-10 text-slate-900">Submit</span><span className="absolute bg-emerald-400 w-0 left-0 inset-y-0  hover:bg-emerald-400  transition-all duration-500 group-hover:w-full"></span></button>
                    </div>

                </form>

            </div>
        </>
    )
}

export default Application
