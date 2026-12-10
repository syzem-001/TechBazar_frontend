import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { UserContext } from '../context/UserContext'

export const ProtectedRoute = () => {
    const { isLoggedIn, isAuthLoading } = useContext(UserContext)
    const location = useLocation()

    if (isAuthLoading) {
        return <div className="flex justify-center p-4">Betöltés...</div>
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" replace state={{ from: location }} />
    }

    return <Outlet />
}
