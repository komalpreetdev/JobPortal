import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const ProtectedRoute = () => {

    const location = useLocation();

    const isAuthenticated = useSelector(
        (state) => state.user.isAuthenticated
    )

    if (!isAuthenticated) {
        return <Navigate to="/Login"
            state={{ from: location }}
            replace />
    }

    return <Outlet />
}

export default ProtectedRoute
