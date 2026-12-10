import React, { useEffect, useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import { FaMapLocation, FaMoneyBill } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { widrawApplication } from '../features/applications/applySlice';
import Swal from "sweetalert2";

const ViewApplication = ({ onClose, applicationDetails, jobs }) => {


    const dispatch = useDispatch();

    const application = applicationDetails;

    const job = jobs.find(
        (item) => item.id === application.jobId
    )


    const widrawHandler = (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You want to windraw this application !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, withdraw it!",
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(widrawApplication(application.id));
                onClose();

                Swal.fire({
                    title: "Withdrawn!",
                    text: "Your application has been withdrawn.",
                    icon: "success"
                });
            }
        });
    }





    return (
        <div className="fixed inset-0 overflow-y-auto  z-50 flex   justify-center bg-black/50 p-4" onClick={onClose}>
            <div className="relative h-fit w-150 rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>

                {/* <button onClick={onClose} className="absolute right-5 top-7 text-gray-500 hover:text-black">
                    <FaTimes size={20} className="cursor-pointer" />
                </button> */}

                <div className="flex justify-between items-center border-b border-gray-300 pb-3">


                    <h2 className="text-xl font-semibold text-gray-800 ">
                        Application Details
                    </h2>

                    <p className="jobStatus inline-block bg-amber-500 text-white text-sm p-1 rounded">{application.status}</p>
                </div>

                <h4 className="font-semibold my-4">JOB INFORMATION</h4>




                <div key={application.id}>
                    <ul className="shadow p-4 flex items-start gap-5 bg-white rounded-xl">
                        <li>
                            <img src={job.company.logo} />
                        </li>
                        <li>

                            <h6 className="font-semibold text-md">{job.title}</h6>
                            <p className="font-semibold text-sm text-gray-600">{job.company.name}</p>
                            <div className="flex">
                                <span className="flex items-center  text-gray-600 text-sm"><FaMapLocation className="mr-2" />{job.location}</span>
                                <span className="flex items-center ml-3  text-gray-600 text-sm"><FaMoneyBill className="mr-2" /> {job.salary}</span>
                            </div>
                        </li>
                    </ul>

                    <h4 className="font-semibold my-4">APPLICANT INFORMATION</h4>

                    <ul className="shadow p-4 bg-white rounded-xl">

                        <li>

                            <h6 className="font-semibold pb-2 text-md">Applicant Details</h6>
                            <div className="grid grid-cols-2">
                                <div>
                                    <p className="pt-2 font-semibold text-sm text-gray-600">Full Name</p>
                                    <span >{application.fullName}</span>
                                </div>
                                <div>
                                    <p className="pt-2 font-semibold text-sm text-gray-600">Email</p>
                                    <span className="break-all">{application.email}</span>
                                </div>
                                <div>
                                    <p className="pt-2 font-semibold text-sm text-gray-600">Phone No</p>
                                    <span>{application.phone}</span>
                                </div>
                                <div>
                                    <p className="pt-2 font-semibold text-sm text-gray-600">Applied Date</p>
                                    <span>{new Date(application.appliedAt).toLocaleDateString('en-IN')}</span>
                                </div>
                                <div>
                                    <p className="pt-2 font-semibold text-sm text-gray-600">Resume</p>
                                    <span>{application.resume}</span>
                                </div>
                            </div>


                        </li>
                    </ul>
                </div>





                <form >

                    <div className='text-center'>
                        <button type="button" onClick={() => widrawHandler(application.id)} className='  w-50  bg-red-400 hover:text-white  hover:bg-red-600 h-10 px-5 cursor-pointer mt-4'>
                            Windraw
                        </button>
                    </div>

                </form>


            </div>
        </div >
    );
};

export default ViewApplication;