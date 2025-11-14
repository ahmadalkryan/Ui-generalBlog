//// src/pages/NotFoundPage.js
//import React from 'react';
//import { Link } from 'react-router-dom';

//const NotFoundPage = () => {
//    return (
//        <div className="text-center flex flex-col items-center justify-center py-20">
//            <h1 className="text-9xl font-extrabold text-indigo-600 tracking-widest">404</h1>
//            <div className="bg-pink-500 px-2 text-sm rounded rotate-12 absolute">
//                Page Not Found
//            </div>
//            <p className="mt-4 text-lg text-gray-600">
//                Sorry, the page you are looking for does not exist.
//            </p>
//            <Link
//                to="/"
//                className="mt-8 inline-block bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-700 transition-transform transform hover:scale-105"
//            >
//                Go to Home
//            </Link>
//        </div>
//    );
//};

//export default NotFoundPage;
// src/pages/NotFoundPage.js
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <div className="text-center flex flex-col items-center justify-center py-20">
            <h1 className="text-9xl font-extrabold text-indigo-600 tracking-widest">404</h1>
            <div className="bg-pink-500 px-2 text-sm rounded rotate-12 absolute text-white">
                Page Not Found
            </div>
            <p className="mt-4 text-xl text-gray-600">
                Oops! The page you're looking for isn't here.
            </p>
            <Link
                to="/"
                className="mt-8 inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
            >
                Return to Homepage
            </Link>
        </div>
    );
};

export default NotFoundPage;