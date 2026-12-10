import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storageModule from "redux-persist/lib/storage";

import userReducer from "../features/auth/authSlice";
import jobReducer from "../features/jobs/jobsSlice";
import savedJobsReducer from "../features/savedJobs/savedSlice";
import applicationReducer from "../features/applications/applySlice";

const storage = storageModule.default;


// Persistence configuration
const persistConfig = {
    key: "user",
    storage,
    whitelist: ["registeredUser", "user", "isAuthenticated"],
};

const applicationPersistConfig = {
    key: "application",
    storage,
    whitelist: ["submit"],
};

const savedJobsPersistConfig = {
    key: "savedJobs",
    storage,
    whitelist: ["savedJobs"],
};

// Persist user reducer
const persistedUserReducer = persistReducer(
    persistConfig,
    userReducer
);

const persistedApplicationReducer = persistReducer(
    applicationPersistConfig,
    applicationReducer
);

const persistedSavedJobsReducer = persistReducer(
    savedJobsPersistConfig,
    savedJobsReducer

)

export const store = configureStore({
    reducer: {
        user: persistedUserReducer,
        jobs: jobReducer,
        savedJobs: persistedSavedJobsReducer,
        application: persistedApplicationReducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    "persist/FLUSH",
                    "persist/REHYDRATE",
                    "persist/PAUSE",
                    "persist/PERSIST",
                    "persist/PURGE",
                    "persist/REGISTER",
                ],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;