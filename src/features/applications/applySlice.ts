import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Form = {
    id: number,
    userId: number,
    jobId: number,
    fullName: string,
    email: string,
    phone: string,
    resume: string,
    coverLetter: string,
    appliedAt: string,
    status: string
};

type ApplyState = {
    submit: Form[],
};

const initialState: ApplyState = {
    submit: []
};

const applicationSlice = createSlice({
    name: "submit",
    initialState,

    reducers: {
        submitForm(state, action: PayloadAction<Form>) {
            state.submit.push(action.payload);
        },

        widrawApplication(state, action) {
            const updatedApplication = state.submit.filter(
                (item)=> item.id !== action.payload
            );

            state.submit = updatedApplication;
        }
    }
})

export const { submitForm ,widrawApplication } = applicationSlice.actions;

export default applicationSlice.reducer;