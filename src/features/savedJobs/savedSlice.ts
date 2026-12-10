import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


type Job = {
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

type savedJobsState = {
    savedJobs : Job[]
}

const initialState: savedJobsState = {
    savedJobs : []
};

const saveJobSlice = createSlice({
    name : "savedJobs",
    initialState,

    reducers : {

        saveJob:(state,action:PayloadAction<Job> )=>{
            const alreadySaved = state.savedJobs.some(
                (job)=> job.id === action.payload.id
            );

            if(!alreadySaved){
                state.savedJobs.push(action.payload);
            }
        },

        removeSavedJob:(state,action:PayloadAction<string>)=>{
            state.savedJobs = state.savedJobs.filter(
                (job)=> job.id !== action.payload
            );
        }

    }
});

export const {saveJob , removeSavedJob} = saveJobSlice.actions;

export default saveJobSlice.reducer;