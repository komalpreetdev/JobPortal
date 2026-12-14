import React from 'react'
import { FaEnvelope, FaLocationArrow, FaMobile } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <footer className='bg-slate-900 text-white p-10 pb-0'>
                <div className='grid grid-cols-1 sm-grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
                    <div className='mb-7 sm:mb-7 md:sm-7 md:sm-0'>
                        <h4 className='pb-2 font-semibold'>JobPortal</h4>
                        <p className='text-sm text-gray-400'>Find your next opportunity with us.</p>
                    </div>

                    <div className='mb-7 sm:mb-7 md:sm-7 md:sm-0'>
                        <h4 className='pb-2 font-semibold'>For Job Seekers</h4>
                        <ul className='text-sm text-gray-300 leading-loose'>
                            <NavLink to="/SavedJobs"><li className='cursor-pointer hover:text-emerald-400 block w-fit'>Saved Jobs</li></NavLink>
                            <NavLink to="/MyApplications"><li className='cursor-pointer hover:text-emerald-400 block w-fit'>My Applications</li></NavLink>
                        </ul>
                    </div>

                    <div className='mb-7 sm:mb-7 md:sm-7 md:sm-0'>
                        <h4 className='pb-2 font-semibold'>Quick Links</h4>
                        <ul className='text-sm text-gray-300 leading-loose'>
                            <NavLink to="/"><li className='cursor-pointer hover:text-emerald-400 block w-fit'>Home</li></NavLink>
                            <NavLink to="/AllJobs"><li className='cursor-pointer hover:text-emerald-400 block w-fit'>All Jobs</li></NavLink>
                            <NavLink to="/Companies"><li className='cursor-pointer hover:text-emerald-400 block w-fit'>Companies</li></NavLink>
                        </ul>
                    </div>

                    <div>
                        <h4 className="pb-2 font-semibold">Contact Us</h4>

                        <ul className="text-sm text-gray-300 leading-loose">
                            <li className="flex items-center gap-2 w-fit">
                                <FaEnvelope className="text-emerald-400 shrink-0" />
                                <a href="mailto:support@jobportal.com" className="no-underline text-inherit">
                                    support@jobportal.com
                                </a>
                            </li>

                            <li className="flex items-center gap-2 w-fit">
                                <FaMobile className="text-emerald-400 shrink-0" />
                                <a href="tel:+91XXXXXXXXXX" className="no-underline text-inherit">
                                    +91 XXXXX XXXXX
                                </a>
                            </li>

                            <li className="flex items-center gap-2 w-fit">
                                <FaLocationArrow className="text-emerald-400 shrink-0" />
                                New Delhi
                            </li>
                        </ul>
                    </div>

                </div>

                <div className='text-sm border-t border-gray-700 mt-10 p-3 text-center'>
                    © 2026 <span className='text-emerald-400'>JobPortal</span>. All Rights Reserved.
                </div>
            </footer>
        </>
    )
}

export default Footer
