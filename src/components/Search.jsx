import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';


const Search = () => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const jobDetails = useSelector(state => state.jobs.jobs);
    const [selectLocation, setSelectLocation] = useState("");
    const [selectCategory, setSelectCategory] = useState("");
    const [title, setTitle] = useState("");

    const locations = [...new Set(jobDetails.map((item) => item.location))];
    const categories = [...new Set(jobDetails.map((item) => item.category))];

    const searchHandler = (event) => {
        event.preventDefault();

        const hasSearchCriteria =
            title.trim() == "" &&
            selectLocation == "" &&
            selectCategory == "";

        if (hasSearchCriteria) {
            navigate("/AllJobs", {
                state: { filterJobs: undefined }
            });
            return;
        }

        const filterJobs = jobDetails.filter((item) => {
            const matchTitle = item.title.toLowerCase().includes(title.toLowerCase()) ||
                item.company.name.toLowerCase().includes(title.toLowerCase());

            const matchLocation = selectLocation === "" || item.location === selectLocation;

            const matchCategory = selectCategory === "" || item.category === selectCategory;

            return (matchTitle && matchLocation && matchCategory);

        });

        navigate("/AllJobs", {
            state: { filterJobs }
        });


    }


    return (
        <div className='p-5'>



            <form onSubmit={searchHandler} className="text-sm md:text-[16px] w-full sm:50 md:w-150 lg:w-200 mx-auto overflow-hidden sm:flex-none md:flex lg:flex mt-8 rounded-2xl items-center justify-between">

                <div className="flex-1 bg-white">
                    <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Job Title or Company" className="h-10 md:h-16 lg:h-16 w-full pl-5  outline-none" />
                </div>

                <div className="flex-1 bg-white">



                    <select value={selectLocation} onChange={(event) => setSelectLocation(event.target.value)} className={`h-10 md:h-16 lg:h-16 w-full pl-5 cursor-pointer border-t border-gray-200 outline-none ${selectLocation == "" ? "text-gray-500" : "text-black"}`}>
                        <option value="">Select Location</option>
                        {
                            locations.map((location) => {
                                return (
                                    <option value={location}>{location}</option>
                                )
                            })
                        }
                    </select>

                </div>

                <div className="flex-1 bg-white">
                    <select value={selectCategory} onChange={(event) => setSelectCategory(event.target.value)} className={`h-10 md:h-16 lg:h-16 w-full pl-5 cursor-pointer border-t border-gray-200 outline-none ${selectCategory == "" ? "text-gray-500" : "text-black"}`}>
                        <option value="">Select Category</option>
                        {
                            categories.map((category) => {
                                return (
                                    <option value={category}>{category}</option>
                                )
                            })
                        }
                    </select>
                </div>

                <div className="flex-1">
                    <button className="cursor-pointer h-12 md:h-16 lg:h-16 w-full bg-emerald-300  text-slate-900 hover:bg-emerald-400">
                        <FaSearch className='inline mr-1 relative top-[-1px]' />
                        <span>Search Job</span>
                    </button>
                </div>
            </form>


        </div>
    )
}

export default Search
