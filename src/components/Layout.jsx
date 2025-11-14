
//import React from 'react';
//import { Outlet, useLocation } from 'react-router-dom';
//import Navbar from './Navbar';

//const Layout = () => {
//    const location = useLocation();

//    // تحديد إذا كانت الصفحة الحالية هي الصفحة الرئيسية
//    const isHomePage = location.pathname === '/';

//    // تحديد إذا كانت الصفحة الحالية هي صفحة إدارة
//    const isAdminPage = location.pathname.startsWith('/admin');

//    return (
//        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
//            <Navbar />

//            {/* المحتوى الرئيسي مع مرونة للنمو */}
//            <main className={`flex-grow ${isHomePage ? '' : 'pt-4'}`}>
//                <div className={`${isHomePage ? '' : 'max-w-7xl mx-auto'} w-full`}>
//                    {/* إضافة مساحة إضافية للصفحات الإدارية */}
//                    {isAdminPage && (
//                        <div className="mb-6 px-4 sm:px-6 lg:px-8">
//                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
//                                <h1 className="text-2xl font-bold text-gray-800">
//                                    {location.pathname.includes('/admin/users') && '👥 User Management'}
//                                    {location.pathname.includes('/admin/categories') && '🗂️ Categories Management'}
//                                    {location.pathname.includes('/admin') && !location.pathname.includes('/admin/users') && !location.pathname.includes('/admin/categories') && '🛠️ Admin Panel'}
//                                </h1>
//                                <p className="text-gray-600 mt-1">
//                                    {location.pathname.includes('/admin/users') && 'Manage user roles and permissions'}
//                                    {location.pathname.includes('/admin/categories') && 'Organize and manage content categories'}
//                                    {location.pathname.includes('/admin') && !location.pathname.includes('/admin/users') && !location.pathname.includes('/admin/categories') && 'Administrative dashboard'}
//                                </p>
//                            </div>
//                        </div>
//                    )}

//                    {/* المحتوى الديناميكي للصفحات */}
//                    <div className={`${isHomePage ? '' : 'px-4 sm:px-6 lg:px-8 pb-8'}`}>
//                        <Outlet />
//                    </div>
//                </div>
//            </main>

//            {/* الفوتر المحسن */}
//            <footer className="bg-white border-t border-gray-200 mt-16">
//                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
//                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//                        {/* معلومات الموقع */}
//                        <div className="col-span-1 md:col-span-2">
//                            <div className="flex items-center mb-4">
//                                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
//                                    General Blog
//                                </span>
//                            </div>
//                            <p className="text-gray-600 text-sm max-w-md">
//                                A modern blogging platform where ideas meet innovation. Share your stories,
//                                connect with readers, and build your digital presence.
//                            </p>
//                            <div className="flex space-x-4 mt-4">
//                                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
//                                    <span className="sr-only">Twitter</span>
//                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
//                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
//                                    </svg>
//                                </a>
//                                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
//                                    <span className="sr-only">GitHub</span>
//                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
//                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
//                                    </svg>
//                                </a>
//                                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
//                                    <span className="sr-only">LinkedIn</span>
//                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
//                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
//                                    </svg>
//                                </a>
//                            </div>
//                        </div>

//                        {/* روابط سريعة */}
//                        <div>
//                            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
//                                Navigation
//                            </h3>
//                            <ul className="space-y-2">
//                                <li>
//                                    <a href="/" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors">
//                                        Home
//                                    </a>
//                                </li>
//                                <li>
//                                    <a href="/articles" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors">
//                                        Articles
//                                    </a>
//                                </li>
//                                <li>
//                                    <a href="/about" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors">
//                                        About
//                                    </a>
//                                </li>
//                                <li>
//                                    <a href="/contact" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors">
//                                        Contact
//                                    </a>
//                                </li>
//                            </ul>
//                        </div>

//                        {/* معلومات الاتصال */}
//                        <div>
//                            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
//                                Contact
//                            </h3>
//                            <ul className="space-y-2 text-sm text-gray-600">
//                                <li>📧 hello@generalblog.com</li>
//                                <li>📞 +1 (555) 123-4567</li>
//                                <li>📍 123 Blog Street, Digital City</li>
//                            </ul>
//                        </div>
//                    </div>

//                    {/* حقوق النشر */}
//                    <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
//                        <p className="text-gray-500 text-sm">
//                            &copy; {new Date().getFullYear()} General Blog. All rights reserved.
//                        </p>
//                        <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-gray-500">
//                            <a href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
//                            <a href="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
//                            <a href="/sitemap" className="hover:text-indigo-600 transition-colors">Sitemap</a>
//                        </div>
//                    </div>
//                </div>
//            </footer>
//        </div>
//    );
//};

//export default Layout;

import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    const location = useLocation();
    const [isDarkMode, setIsDarkMode] = useState(false);

    // تحميل وضع الظلام من localStorage عند التحميل
    useEffect(() => {
        const savedTheme = localStorage.getItem('darkMode');
        if (savedTheme) {
            setIsDarkMode(JSON.parse(savedTheme));
        }
    }, []);

    // حفظ وضع الظلام في localStorage عند التغيير
    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(isDarkMode));

        // إضافة/إزالة class من body لتطبيق الأنماط
        if (isDarkMode) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    // تحديد إذا كانت الصفحة الحالية هي الصفحة الرئيسية
    const isHomePage = location.pathname === '/';

    // تحديد إذا كانت الصفحة الحالية هي صفحة إدارة
    const isAdminPage = location.pathname.startsWith('/admin');

    // أنماط الخلفية بناءً على وضع الظلام
    const backgroundStyle = isDarkMode
        ? 'bg-gradient-to-br from-gray-900 to-gray-800'
        : 'bg-gradient-to-br from-gray-50 to-gray-100';

    const footerStyle = isDarkMode
        ? 'bg-gray-900 border-t border-gray-700'
        : 'bg-white border-t border-gray-200';

    const adminPanelStyle = isDarkMode
        ? 'bg-gray-800 border-gray-700 text-white'
        : 'bg-white border-gray-200 text-gray-800';

    return (
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${backgroundStyle}`}>
            <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

            {/* المحتوى الرئيسي مع مرونة للنمو */}
            <main className={`flex-grow ${isHomePage ? '' : 'pt-4'}`}>
                <div className={`${isHomePage ? '' : 'max-w-7xl mx-auto'} w-full`}>
                    {/* إضافة مساحة إضافية للصفحات الإدارية */}
                    {isAdminPage && (
                        <div className="mb-6 px-4 sm:px-6 lg:px-8">
                            <div className={`rounded-lg shadow-sm border p-4 transition-colors duration-300 ${adminPanelStyle}`}>
                                <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                                    {location.pathname.includes('/admin/users') && '👥 User Management'}
                                    {location.pathname.includes('/admin/categories') && '🗂️ Categories Management'}
                                    {location.pathname.includes('/admin') && !location.pathname.includes('/admin/users') && !location.pathname.includes('/admin/categories') && '🛠️ Admin Panel'}
                                </h1>
                                <p className={`mt-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {location.pathname.includes('/admin/users') && 'Manage user roles and permissions'}
                                    {location.pathname.includes('/admin/categories') && 'Organize and manage content categories'}
                                    {location.pathname.includes('/admin') && !location.pathname.includes('/admin/users') && !location.pathname.includes('/admin/categories') && 'Administrative dashboard'}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* المحتوى الديناميكي للصفحات */}
                    <div className={`${isHomePage ? '' : 'px-4 sm:px-6 lg:px-8 pb-8'}`}>
                        <Outlet />
                    </div>
                </div>
            </main>

            {/* الفوتر المحسن */}
            <footer className={`${footerStyle} mt-16 transition-colors duration-300`}>
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* معلومات الموقع */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center mb-4">
                                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                                    General Blog
                                </span>
                            </div>
                            <p className={`text-sm max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                A modern blogging platform where ideas meet innovation. Share your stories,
                                connect with readers, and build your digital presence.
                            </p>
                            <div className="flex space-x-4 mt-4">
                                <a href="#" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-400 hover:text-indigo-600'}`}>
                                    <span className="sr-only">Twitter</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </a>
                                <a href="#" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-400 hover:text-indigo-600'}`}>
                                    <span className="sr-only">GitHub</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                    </svg>
                                </a>
                                <a href="#" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-400 hover:text-indigo-600'}`}>
                                    <span className="sr-only">LinkedIn</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* روابط سريعة */}
                        <div>
                            <h3 className={`text-sm font-semibold tracking-wider uppercase mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Navigation
                            </h3>
                            <ul className="space-y-2">
                                <li>
                                    <a href="/" className={`text-sm transition-colors ${isDarkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-600 hover:text-indigo-600'}`}>
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="/articles" className={`text-sm transition-colors ${isDarkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-600 hover:text-indigo-600'}`}>
                                        Articles
                                    </a>
                                </li>
                                <li>
                                    <a href="/about" className={`text-sm transition-colors ${isDarkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-600 hover:text-indigo-600'}`}>
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a href="/contact" className={`text-sm transition-colors ${isDarkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-600 hover:text-indigo-600'}`}>
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* معلومات الاتصال */}
                        <div>
                            <h3 className={`text-sm font-semibold tracking-wider uppercase mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Contact
                            </h3>
                            <ul className={`space-y-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                <li>📧 hello@generalblog.com</li>
                                <li>📞 +1 (555) 123-4567</li>
                                <li>📍 123 Blog Street, Digital City</li>
                            </ul>
                        </div>
                    </div>

                    {/* حقوق النشر */}
                    <div className={`mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            &copy; {new Date().getFullYear()} General Blog. All rights reserved.
                        </p>
                        <div className="mt-4 md:mt-0 flex space-x-6 text-sm">
                            <a href="/privacy" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-500 hover:text-indigo-600'}`}>Privacy Policy</a>
                            <a href="/terms" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-500 hover:text-indigo-600'}`}>Terms of Service</a>
                            <a href="/sitemap" className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-500 hover:text-indigo-600'}`}>Sitemap</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;