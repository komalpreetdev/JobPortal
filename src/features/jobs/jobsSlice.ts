import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import jobsData from '../../api/jobs.json';

type job = {
    id: string;
    title: string;
    location: string;
    salary: string;
    description:string;
    company:Company;
};

type Company = {
    id: string;
    name: string;
    logo: string;
    description: string;
}

type JobsState = {
    jobs: job[];
    loading: boolean;
    error: boolean;
};

const initialState: JobsState = {
    jobs: [],
    loading: false,
    error: false,
};

export const fetchJobs = createAsyncThunk(
    "jobs/fetchJobs",

    async () => {
        return jobsData;
    }
)

const jobSlice = createSlice({
    name: "jobs",
    initialState,

    reducers :{},

    extraReducers: (builder) => {
        builder

        .addCase(fetchJobs.pending, (state)=>{
            state.loading =  true;
            state.error = false;
        })

        .addCase(fetchJobs.fulfilled, (state,action)=>{
            state.loading =  false;
            state.jobs = action.payload;
            state.error = false;
        })

        .addCase(fetchJobs.rejected, (state)=>{
            state.loading =  false;
            state.error = true;
        })



    },
});

export default jobSlice.reducer;