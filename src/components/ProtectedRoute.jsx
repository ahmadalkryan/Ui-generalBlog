//// src/components/ProtectedRoute.js
//import React from 'react';
//import { Navigate } from 'react-router-dom';
//import { useAuth } from '../context/AuthContext';

//const ProtectedRoute = ({ children, allowedRoles }) => {
//    const { isAuthenticated, user } = useAuth();

//    if (!isAuthenticated) {
//        // Redirect them to the /login page, but save the current location they were
//        // trying to go to so we can send them there after they login.
//        return <Navigate to="/login" replace />;
//    }

//    if (allowedRoles && !allowedRoles.includes(user.role)) {
//        // If the user is logged in but doesn't have the required role,
//        // redirect them to the home page (or a dedicated "Unauthorized" page).
//        return <Navigate to="/" replace />;
//    }

//    return children;
//};

//export default ProtectedRoute;

// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { isAuthenticated, user, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>; // √Ê √Ì ‘«‘…  Õ„Ì·
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Ì„ﬂ‰  ÊÃÌÂÂ ·’›Õ… "€Ì— „’—Õ »Â"
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;