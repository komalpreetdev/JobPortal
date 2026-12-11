import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";

import userReducer from "../features/auth/authSlice";
import jobReducer from "../features/jobs/jobsSlice";
import savedJobsReducer from "../features/savedJobs/savedSlice";
import applicationReducer from "../features/applications/applySlice";

// Custom localStorage adapter
const storage = {
    getItem: (key: string): Promise<string | null> => {
        return Promise.resolve(localStorage.getItem(key));
    },

    setItem: (key: string, value: string): Promise<void> => {
        localStorage.setItem(key, value);
        return Promise.resolve();
    },

    removeItem: (key: string): Promise<void> => {
        localStorage.removeItem(key);
        return Promise.resolve();
    },
};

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

// Persist reducers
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
);

// Configure Redux Store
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

// TypeScript types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
