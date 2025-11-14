//main
//export default Navbar;

//import React from 'react';
//import { Link, NavLink } from 'react-router-dom';
//import { useAuth } from '../context/AuthContext';

//const Navbar = () => {
//    const { isAuthenticated, user, isAdmin, logout } = useAuth();

//    const activeLinkStyle = {
//        color: '#ec4899', // Pink-500 for active links
//        fontWeight: 'bold',
//    };

//    return (
//        <nav className="bg-white shadow-md sticky top-0 z-50">
//            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                <div className="flex items-center justify-between h-16">
//                    {/* Logo */}
//                    <div className="flex-shrink-0">
//                        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
//                         General Blog
//                        </Link>
//                    </div>

//                    {/* Navigation Links */}
//                    <div className="hidden md:flex items-center space-x-8">
//                        <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Home</NavLink>
//                        {isAdmin && (
//                            <NavLink to="/admin/categories" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Manage Categories</NavLink>




//                        )}
//                        {isAdmin && (
//                            <NavLink to="/admin/users" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Manage Users </NavLink>
//                        )}

//                        {isAuthenticated && (
//                            <NavLink to="/articles/new" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>New Article</NavLink>
//                        )}
//                    </div>

//                    {/* Auth Links & User Info */}
//                    <div className="hidden md:flex items-center space-x-4">
//                        {isAuthenticated ? (
//                            <>
//                                <span className="text-gray-700">Welcome, {user.name}</span>
//                                <button
//                                    onClick={logout}
//                                    className="bg-pink-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-700 transition-colors"
//                                >
//                                    Logout
//                                </button>
//                            </>
//                        ) : (
//                            <>
//                                <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition-colors">Login</Link>
//                                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
//                                    Register
//                                </Link>
//                            </>
//                        )}
//                    </div>
//                </div>
//            </div>
//        </nav>
//    );
//};

//export default Navbar;


//import React, { useState, useEffect } from 'react';
//import { Link, NavLink, useLocation } from 'react-router-dom';
//import { useAuth } from '../context/AuthContext';

//const Navbar = () => {
//    const { isAuthenticated, user, isAdmin, logout } = useAuth();
//    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//    const [isScrolled, setIsScrolled] = useState(false);
//    const location = useLocation();

//    // إغلاق المنيو الموبايل عند تغيير المسار
//    useEffect(() => {
//        setIsMobileMenuOpen(false);
//    }, [location]);

//    // تأثير التمرير لإضافة ظل
//    useEffect(() => {
//        const handleScroll = () => {
//            setIsScrolled(window.scrollY > 10);
//        };
//        window.addEventListener('scroll', handleScroll);
//        return () => window.removeEventListener('scroll', handleScroll);
//    }, []);

//    const activeLinkStyle = {
//        color: '#ec4899',
//        fontWeight: '600',
//    };

//    const defaultLinkStyle = {
//        color: '#4B5563',
//        fontWeight: '500',
//    };

//    const toggleMobileMenu = () => {
//        setIsMobileMenuOpen(!isMobileMenuOpen);
//    };

//    const handleLogout = () => {
//        logout();
//        setIsMobileMenuOpen(false);
//    };

//    return (
//        <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : 'shadow-md'
//            }`}>
//            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                <div className="flex items-center justify-between h-16">
//                    {/* Logo */}
//                    <div className="flex-shrink-0 flex items-center">
//                        <Link
//                            to="/"
//                            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"
//                        >
//                            📝 General Blog
//                        </Link>
//                    </div>

//                    {/* Desktop Navigation - Middle */}
//                    <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
//                        <div className="flex items-center space-x-6">
//                            <NavLink
//                                to="/"
//                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                className="hover:text-indigo-600 transition-colors duration-200 py-2 relative group"
//                            >
//                                🏠 Home
//                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
//                            </NavLink>

//                            <NavLink
//                                to="/"
//                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                className="hover:text-indigo-600 transition-colors duration-200 py-2 relative group"
//                            >
//                                📚 Articles
//                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
//                            </NavLink>

//                            {isAdmin && (
//                                <NavLink
//                                    to="/admin/categories"
//                                    style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                    className="hover:text-indigo-600 transition-colors duration-200 py-2 relative group"
//                                >
//                                    🗂️ Categories
//                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
//                                </NavLink>
//                            )}
//                        </div>
//                    </div>

//                    {/* Desktop Navigation - Right */}
//                    <div className="hidden lg:flex items-center space-x-4">
//                        {/* Admin Links */}
//                        {isAdmin && (
//                            <div className="flex items-center space-x-3 mr-4 pl-4 border-l border-gray-200">
//                                <NavLink
//                                    to="/admin/users"
//                                    style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                    className="hover:text-indigo-600 transition-colors duration-200 text-sm"
//                                >
//                                    👥 Users
//                                </NavLink>
//                            </div>
//                        )}

//                        {/* Create Article */}
//                        {isAuthenticated && (
//                            <NavLink
//                                to="/articles/new"
//                                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow hover:shadow-lg"
//                            >
//                                ✏️ New Article
//                            </NavLink>
//                        )}

//                        {/* User Info & Auth */}
//                        <div className="flex items-center space-x-3">
//                            {isAuthenticated ? (
//                                <>
//                                    <div className="flex items-center space-x-3">
//                                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
//                                            {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
//                                        </div>
//                                        <div className="hidden xl:block">
//                                            <div className="text-sm font-medium text-gray-900">
//                                                {user?.name || user?.email?.split('@')[0] || 'User'}
//                                            </div>
//                                            <div className="text-xs text-gray-500 capitalize">
//                                                {user?.role?.toLowerCase() || 'user'}
//                                            </div>
//                                        </div>
//                                    </div>
//                                    <button
//                                        onClick={handleLogout}
//                                        className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-pink-600 hover:to-pink-700 transition-all duration-200 shadow hover:shadow-lg"
//                                    >
//                                        🚪 Logout
//                                    </button>
//                                </>
//                            ) : (
//                                <div className="flex items-center space-x-3">
//                                    <Link
//                                        to="/login"
//                                        className="text-gray-700 hover:text-indigo-600 transition-colors duration-200 font-medium"
//                                    >
//                                        🔑 Login
//                                    </Link>
//                                    <Link
//                                        to="/register"
//                                        className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow hover:shadow-lg"
//                                    >
//                                        📝 Register
//                                    </Link>
//                                </div>
//                            )}
//                        </div>
//                    </div>

//                    {/* Mobile menu button */}
//                    <div className="lg:hidden flex items-center space-x-3">
//                        {isAuthenticated && (
//                            <div className="flex items-center space-x-2">
//                                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
//                                    {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
//                                </div>
//                            </div>
//                        )}
//                        <button
//                            onClick={toggleMobileMenu}
//                            className="text-gray-700 hover:text-indigo-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
//                            aria-label="Toggle menu"
//                        >
//                            {isMobileMenuOpen ? (
//                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                                </svg>
//                            ) : (
//                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                                </svg>
//                            )}
//                        </button>
//                    </div>
//                </div>
//            </div>

//            {/* Mobile menu */}
//            <div className={`lg:hidden transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//                } overflow-hidden`}>
//                <div className="bg-white border-t border-gray-200 px-4 pt-2 pb-4 space-y-3 shadow-lg">
//                    {/* Main Links */}
//                    <div className="space-y-2">
//                        <NavLink
//                            to="/"
//                            style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                            className="block px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-lg font-medium"
//                        >
//                            🏠 Home
//                        </NavLink>

//                        <NavLink
//                            to="/articles"
//                            style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                            className="block px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-lg font-medium"
//                        >
//                            📚 All Articles
//                        </NavLink>
//                    </div>

//                    {/* Admin Links */}
//                    {isAdmin && (
//                        <div className="border-t border-gray-100 pt-3 space-y-2">
//                            <div className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                                Admin Panel
//                            </div>
//                            <NavLink
//                                to="/admin/categories"
//                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                className="block px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
//                            >
//                                🗂️ Manage Categories
//                            </NavLink>
//                            <NavLink
//                                to="/admin/users"
//                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
//                                className="block px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
//                            >
//                                👥 Manage Users
//                            </NavLink>
//                        </div>
//                    )}

//                    {/* Create Article */}
//                    {isAuthenticated && (
//                        <div className="border-t border-gray-100 pt-3">
//                            <NavLink
//                                to="/articles/new"
//                                className="block w-full text-center bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow"
//                            >
//                                ✏️ Write New Article
//                            </NavLink>
//                        </div>
//                    )}

//                    {/* Auth Section */}
//                    <div className="border-t border-gray-100 pt-3">
//                        {isAuthenticated ? (
//                            <div className="space-y-3">
//                                <div className="flex items-center space-x-3 px-3 py-2">
//                                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
//                                        {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
//                                    </div>
//                                    <div>
//                                        <div className="font-medium text-gray-900">
//                                            {user?.name || user?.email || 'User'}
//                                        </div>
//                                        <div className="text-sm text-gray-500 capitalize">
//                                            {user?.role?.toLowerCase() || 'user'}
//                                        </div>
//                                    </div>
//                                </div>
//                                <button
//                                    onClick={handleLogout}
//                                    className="block w-full text-center bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:from-pink-600 hover:to-pink-700 transition-all duration-200 shadow"
//                                >
//                                    🚪 Logout
//                                </button>
//                            </div>
//                        ) : (
//                            <div className="space-y-3">
//                                <Link
//                                    to="/login"
//                                    className="block w-full text-center bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
//                                >
//                                    🔑 Login
//                                </Link>
//                                <Link
//                                    to="/register"
//                                    className="block w-full text-center bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow"
//                                >
//                                    📝 Create Account
//                                </Link>
//                            </div>
//                        )}
//                    </div>
//                </div>
//            </div>
//        </nav>
//    );
//};

//export default Navbar;
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
    const { isAuthenticated, user, isAdmin, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    // إغلاق المنيو الموبايل عند تغيير المسار
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    // تأثير التمرير لإضافة ظل
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const activeLinkStyle = {
        color: '#ec4899',
        fontWeight: '600',
    };

    const defaultLinkStyle = {
        color: isDarkMode ? '#D1D5DB' : '#4B5563',
        fontWeight: '500',
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
    };

    // أنماط بناءً على وضع الظلام
    const navBackground = isDarkMode ? 'bg-gray-900' : 'bg-white';
    const navShadow = isScrolled ? 'shadow-lg' : 'shadow-md';
    const textColor = isDarkMode ? 'text-gray-300' : 'text-gray-700';
    const hoverColor = isDarkMode ? 'hover:text-indigo-400' : 'hover:text-indigo-600';
    const mobileMenuBackground = isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200';
    const mobileMenuItemHover = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50';

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${navBackground} ${navShadow}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            to="/"
                            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"
                        >
                            📝 General Blog
                        </Link>
                    </div>

                    {/* Desktop Navigation - Middle */}
                    <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
                        <div className="flex items-center space-x-6">
                            <NavLink
                                to="/"
                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                className="transition-colors duration-200 py-2 relative group"
                            >
                                🏠 Home
                                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full ${isDarkMode ? 'bg-indigo-400' : 'bg-indigo-600'}`}></span>
                            </NavLink>

                            <NavLink
                                to="/articles"
                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                className="transition-colors duration-200 py-2 relative group"
                            >
                                📚 Articles
                                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full ${isDarkMode ? 'bg-indigo-400' : 'bg-indigo-600'}`}></span>
                            </NavLink>

                            {isAdmin && (
                                <NavLink
                                    to="/admin/categories"
                                    style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                    className="transition-colors duration-200 py-2 relative group"
                                >
                                    🗂️ Categories
                                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full ${isDarkMode ? 'bg-indigo-400' : 'bg-indigo-600'}`}></span>
                                </NavLink>
                            )}
                        </div>
                    </div>

                    {/* Desktop Navigation - Right */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {/* زر تبديل وضع الظلام */}
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ? '🌙' : '☀️'}
                        </button>

                        {/* Admin Links */}
                        {isAdmin && (
                            <div className={`flex items-center space-x-3 mr-4 pl-4 border-l ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                                <NavLink
                                    to="/admin/users"
                                    style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                    className="transition-colors duration-200 text-sm"
                                >
                                    👥 Users
                                </NavLink>
                            </div>
                        )}

                        {/* Create Article */}
                        {isAuthenticated && (
                            <NavLink
                                to="/articles/new"
                                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow hover:shadow-lg"
                            >
                                ✏️ New Article
                            </NavLink>
                        )}

                        {/* User Info & Auth */}
                        <div className="flex items-center space-x-3">
                            {isAuthenticated ? (
                                <>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                                            {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                                        </div>
                                        <div className="hidden xl:block">
                                            <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                {user?.name || user?.email?.split('@')[0] || 'User'}
                                            </div>
                                            <div className={`text-xs capitalize ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                {user?.role?.toLowerCase() || 'user'}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-pink-600 hover:to-pink-700 transition-all duration-200 shadow hover:shadow-lg"
                                    >
                                        🚪 Logout
                                    </button>
                                </>
                            ) : (
                                <div className="flex items-center space-x-3">
                                    <Link
                                        to="/login"
                                        className={`transition-colors duration-200 font-medium ${textColor} ${hoverColor}`}
                                    >
                                        🔑 Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow hover:shadow-lg"
                                    >
                                        📝 Register
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden flex items-center space-x-3">
                        {/* زر وضع الظلام في الموبايل */}
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ? '🌙' : '☀️'}
                        </button>

                        {isAuthenticated && (
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                                    {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                                </div>
                            </div>
                        )}
                        <button
                            onClick={toggleMobileMenu}
                            className={`p-2 rounded-lg transition-colors duration-200 ${textColor} ${hoverColor} ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`lg:hidden transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                <div className={`${mobileMenuBackground} border-t px-4 pt-2 pb-4 space-y-3 shadow-lg`}>
                    {/* Main Links */}
                    <div className="space-y-2">
                        <NavLink
                            to="/"
                            style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                            className={`block px-3 py-3 rounded-lg transition-colors duration-200 text-lg font-medium ${mobileMenuItemHover}`}
                        >
                            🏠 Home
                        </NavLink>

                        <NavLink
                            to="/articles"
                            style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                            className={`block px-3 py-3 rounded-lg transition-colors duration-200 text-lg font-medium ${mobileMenuItemHover}`}
                        >
                            📚 All Articles
                        </NavLink>
                    </div>

                    {/* Admin Links */}
                    {isAdmin && (
                        <div className={`border-t pt-3 space-y-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                            <div className={`px-3 text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                Admin Panel
                            </div>
                            <NavLink
                                to="/admin/categories"
                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                className={`block px-3 py-3 rounded-lg transition-colors duration-200 ${mobileMenuItemHover}`}
                            >
                                🗂️ Manage Categories
                            </NavLink>
                            <NavLink
                                to="/admin/users"
                                style={({ isActive }) => isActive ? activeLinkStyle : defaultLinkStyle}
                                className={`block px-3 py-3 rounded-lg transition-colors duration-200 ${mobileMenuItemHover}`}
                            >
                                👥 Manage Users
                            </NavLink>
                        </div>
                    )}

                    {/* Create Article */}
                    {isAuthenticated && (
                        <div className={`border-t pt-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                            <NavLink
                                to="/articles/new"
                                className="block w-full text-center bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow"
                            >
                                ✏️ Write New Article
                            </NavLink>
                        </div>
                    )}

                    {/* Auth Section */}
                    <div className={`border-t pt-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                        {isAuthenticated ? (
                            <div className="space-y-3">
                                <div className="flex items-center space-x-3 px-3 py-2">
                                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                                        {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                            {user?.name || user?.email || 'User'}
                                        </div>
                                        <div className={`text-sm capitalize ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {user?.role?.toLowerCase() || 'user'}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-center bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:from-pink-600 hover:to-pink-700 transition-all duration-200 shadow"
                                >
                                    🚪 Logout
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <Link
                                    to="/login"
                                    className={`block w-full text-center px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    🔑 Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="block w-full text-center bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow"
                                >
                                    📝 Create Account
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;