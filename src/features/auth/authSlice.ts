import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type User = {
    id: number;
    name: string;
    email: string;
    profilePhoto: string;
};

type Register = {
    id: number;
    name: string;
    email: string;
    password: string;
    profilePhoto: string;
};

type UpdateProfile = {
    name: string;
    email: string;
    profilePhoto: string;
};

type AuthState = {
    registeredUser: Register[];
    user: User | null;
    isAuthenticated: boolean;
};

const initialState: AuthState = {
    registeredUser: [],
    user: null,
    isAuthenticated: false,
};

const userSlice = createSlice({

    name: "user",
    initialState,

    reducers: {

        updateProfile(state, action: PayloadAction<UpdateProfile>) {

            if (!state.user) return;

            state.user = {
                ...state.user,
                ...action.payload
            };

            const registeredUser = state.registeredUser.find(
                (item) => item.id === state.user!.id
            );

            if (registeredUser) {
                Object.assign(registeredUser, action.payload);
            }
        },

        registerUser(state, action: PayloadAction<Register>) {
            state.registeredUser.push(action.payload);
        },

        loginUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        logoutUser(state) {
            state.user = null;
            state.isAuthenticated = false;
        },
    },
});

export const { loginUser, logoutUser, registerUser, updateProfile } = userSlice.actions;

export default userSlice.reducer;