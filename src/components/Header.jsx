import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
    const { isAuthenticated, user, isAdmin, logout } = useAuth();

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-indigo-600">
                    „œÊ‰ Ì
                </Link>
                <div className="flex items-center space-x-4">
                    <NavLink to="/" className={({ isActive }) => `text-gray-600 hover:text-indigo-600 ${isActive ? 'font-bold text-indigo-600' : ''}`}>
                        «·—∆Ì”Ì…
                    </NavLink>

                    {isAuthenticated && (
                        <>
                            {isAdmin && (
                                <NavLink to="/admin/categories" className={({ isActive }) => `text-gray-600 hover:text-indigo-600 ${isActive ? 'font-bold text-indigo-600' : ''}`}>
                                    ≈œ«—… «· ’‰Ì›« 
                                </NavLink>
                            )}
                            <NavLink to="/articles/new" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 text-sm">
                                „ﬁ«· ÃœÌœ
                            </NavLink>
                        </>
                    )}
                </div>
                <div className="flex items-center space-x-4">
                    {isAuthenticated ? (
                        <>
                            <span className="text-gray-800">„—Õ»«, {user.name}</span>
                            <button
                                onClick={logout}
                                className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 text-sm"
                            >
                                 ”ÃÌ· «·Œ—ÊÃ
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-indigo-600">
                                 ”ÃÌ· «·œŒÊ·
                            </Link>
                            <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 text-sm">
                                ≈‰‘«¡ Õ”«»
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;