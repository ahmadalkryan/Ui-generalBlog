


//// src/context/AuthContext.js


//// src/context/AuthContext.js

//import { createContext, useState, useContext, useEffect } from 'react';
//import { logout as apiLogout } from '../api/authService'; // تأكد من أن المسار صحيح

//// ✅ أنشئ السياق في البداية
//const AuthContext = createContext(null);

//// ✅ أنشئ الـ Hook المخصص لتسهيل استخدام السياق
//export const useAuth = () => {
//    const context = useContext(AuthContext);
//    if (context === undefined) {
//        throw new Error('useAuth must be used within an AuthProvider');
//    }
//    return context;
//};

//// ✅ أنشئ المكون المزود للسياق (Provider Component)
//export const AuthProvider = ({ children }) => {
//    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('authToken'));
//    const [role, setRole] = useState(localStorage.getItem('role'));
//    const [userId, setUserId] = useState(localStorage.getItem('userId'));
//    const [isLoading, setIsLoading] = useState(true);

//    useEffect(() => {
//        const token = localStorage.getItem('authToken');
//        const userRole = localStorage.getItem('role');
//        const id = localStorage.getItem('userId');

//        setIsAuthenticated(!!token);
//        setRole(userRole);
//        setUserId(id);
//        setIsLoading(false);

//        // هذا المستمع يضمن تحديث الحالة إذا تم تسجيل الخروج من تبويب آخر
//        const handleStorageChange = () => {
//            const newToken = localStorage.getItem('authToken');
//            setIsAuthenticated(!!newToken);
//            setRole(localStorage.getItem('role'));
//            setUserId(localStorage.getItem('userId'));
//        };

//        window.addEventListener('storage', handleStorageChange);
//        return () => window.removeEventListener('storage', handleStorageChange);
//    }, []);

//    const handleLogin = () => {
//        setIsAuthenticated(true);
//        setRole(localStorage.getItem('role'));
//        setUserId(localStorage.getItem('userId'));
//    };

//    const logout = async () => {
//        try {
//            await apiLogout();
//        } catch (error) {
//            console.error("Logout API call failed, but proceeding with client-side logout.", error);
//        } finally {
//            localStorage.removeItem('authToken');
//            localStorage.removeItem('role');
//            localStorage.removeItem('userId');
//            localStorage.removeItem('userName');
//            localStorage.removeItem('expires');
//            setIsAuthenticated(false);
//            setRole(null);
//            setUserId(null);
//            window.location.href = '/login';
//        }
//    };

//    const value = {
//        isAuthenticated,
//        role,
//        userId,
//        isLoading,
//        logout,
//        handleLogin
//    };

//    // لا تعرض التطبيق حتى تنتهي عملية التحقق الأولية
//    if (isLoading) {
//        return <div>Loading user state...</div>;
//    }

//    return (
//        <AuthContext.Provider value={value}>
//            {children}
//        </AuthContext.Provider>
//    );
//};

/* eslint-disable react-refresh/only-export-components */
// src/context/AuthContext.js
import { createContext, useState, useContext, useEffect } from 'react';
import { logout as apiLogout } from '../api/authService';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('authToken'));
    const [user, setUser] = useState({
        id: localStorage.getItem('userId'),
        name: localStorage.getItem('userName'),
        role: localStorage.getItem('role'),
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // This effect syncs state with localStorage on initial load and tab changes.
        const syncAuthState = () => {
            const token = localStorage.getItem('authToken');
            setIsAuthenticated(!!token);
            setUser({
                id: localStorage.getItem('userId'),
                name: localStorage.getItem('userName'),
                role: localStorage.getItem('role'),
            });
            setIsLoading(false);
        };
        syncAuthState();
        window.addEventListener('storage', syncAuthState);
        return () => window.removeEventListener('storage', syncAuthState);
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setUser({
            id: localStorage.getItem('userId'),
            name: localStorage.getItem('userName'),
            role: localStorage.getItem('role'),
        });
    };

    const logout = async () => {
        try {
            await apiLogout();
        } catch (error) {
            console.error("Logout API call failed, but proceeding.", error);
        } finally {
            localStorage.clear();
            setIsAuthenticated(false);
            setUser({ id: null, name: null, role: null });
            window.location.href = '/login';
        }
    };

    const value = {
        isAuthenticated,
        user,
        isLoading,
        logout,
        handleLogin,
        // Helper booleans for easy role checking
        isAdmin: user.role === 'Admin',
        isWriter: user.role === 'Writer',
    };

    if (isLoading) {
        return <div>Loading session...</div>;
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};