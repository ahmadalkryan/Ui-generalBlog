////// src/pages/RegisterPage.js

////import React, { useState } from 'react';
////import { useNavigate, Link } from 'react-router-dom';
////import { useAuth } from '../context/AuthContext';
////import './AuthForm.css';

////const RegisterPage = () => {
////    const [email, setEmail] = useState('');
////    const [password, setPassword] = useState('');
////    const [error, setError] = useState('');
////    const { register } = useAuth();
////    const navigate = useNavigate();

////    const handleSubmit = async (e) => {
////        e.preventDefault();
////        setError('');
////        try {
////            await register(email, password);
////            navigate('/'); // «·«‰ ﬁ«· ≈·Ï «·’›Õ… «·—∆Ì”Ì… »⁄œ ≈‰‘«¡ «·Õ”«»
////        } catch (err) {
////            setError(err.message || '›‘· ≈‰‘«¡ «·Õ”«». ﬁœ ÌﬂÊ‰ «·»—Ìœ «·≈·ﬂ —Ê‰Ì „” Œœ„« »«·›⁄·.');
////        }
////    };

////    return (
////        <div className="auth-container">
////            <form className="auth-form" onSubmit={handleSubmit}>
////                <h2>Create new Account</h2>
////                {error && <p className="error-message">{error}</p>}
////                <div className="form-group">
////                    <label htmlFor="email"> email </label>
////                    <input
////                        type="email"
////                        id="email"
////                        value={email}
////                        onChange={(e) => setEmail(e.target.value)}
////                        required
////                    />
////                </div>
////                <div className="form-group">
////                    <label htmlFor="password"> password</label>
////                    <input
////                        type="password"
////                        id="password"
////                        value={password}
////                        onChange={(e) => setPassword(e.target.value)}
////                        required
////                    />
////                </div>
////                <button type="submit" className="auth-button">≈‰‘«¡ Õ”«»</button>
////                <p className="auth-switch">
////                    ·œÌﬂ Õ”«» »«·›⁄·ø <Link to="/login">”Ã· «·œŒÊ·</Link>
////                </p>
////            </form>
////        </div>
////    );
////};

////export default RegisterPage;



////};

////export default RegisterPage;



////import React, { useState } from 'react';
////import { useNavigate, Link } from 'react-router-dom';
////import { register } from '../api/authService';

////const RegisterPage = () => {
////    const [formData, setFormData] = useState({
////        username: '',
////        email: '',
////        password: '',
////        confirmPassword: '',
////        agreeTerms: false
////    });
////    const [error, setError] = useState('');
////    const [loading, setLoading] = useState(false);

////    const navigate = useNavigate();

////    const handleChange = (e) => {
////        const { name, value, type, checked } = e.target;
////        setFormData(prev => ({
////            ...prev,
////            [name]: type === 'checkbox' ? checked : value
////        }));
////    };

////    const handleSubmit = async (e) => {
////        e.preventDefault();
////        if (formData.password !== formData.confirmPassword) {
////            setError('Passwords do not match');
////            return;
////        }
////        if (!formData.agreeTerms) {
////            setError('Please agree to the terms and conditions');
////            return;
////        }

////        setLoading(true);
////        setError('');
////        try {
////            await register(formData.username, formData.email, formData.password, formData.confirmPassword);
////            alert('Account created successfully! Please log in.');
////            navigate('/login');
////        } catch (err) {
////            setError(err.message || 'Registration failed. The email may already be in use.');
////        } finally {
////            setLoading(false);
////        }
////    };

////    return (
////        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
////            <div className="w-full max-w-6xl mx-auto">
////                <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row border border-white/20">

////                    {/* Left Side: Image & Content */}
////                    <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-purple-500 to-pink-600">
////                        <div className="absolute inset-0 bg-black/10"></div>
////                        <img
////                            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
////                            alt="Community collaboration"
////                            className="w-full h-full object-cover mix-blend-overlay"
////                        />
////                        <div className="absolute inset-0 flex items-center justify-center p-12">
////                            <div className="text-center text-white">
////                                <h3 className="text-3xl font-bold mb-4">Start Your Journey</h3>
////                                <p className="text-lg opacity-90">Join thousands of users who share their stories and connect with others.</p>
////                            </div>
////                        </div>
////                    </div>

////                    {/* Right Side: Form */}
////                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
////                        <div className="text-center mb-8">
////                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
////                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
////                                </svg>
////                            </div>
////                            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent mb-3">
////                                Create Account
////                            </h2>
////                            <p className="text-gray-600 text-lg">Join our community today</p>
////                        </div>

////                        <form onSubmit={handleSubmit} className="space-y-5">
////                            {error && (
////                                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-shake" role="alert">
////                                    <div className="flex items-center">
////                                        <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
////                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
////                                        </svg>
////                                        <span className="text-red-700 font-medium">{error}</span>
////                                    </div>
////                                </div>
////                            )}

////                            <div className="grid grid-cols-1 gap-5">
////                                <div className="space-y-2">
////                                    <label htmlFor="username" className="block text-sm font-semibold text-gray-700">Username</label>
////                                    <div className="relative">
////                                        <input
////                                            type="text"
////                                            id="username"
////                                            name="username"
////                                            value={formData.username}
////                                            onChange={handleChange}
////                                            required
////                                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                     focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200
////                                                     hover:border-gray-300"
////                                            placeholder="Choose a username"
////                                        />
////                                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
////                                        </svg>
////                                    </div>
////                                </div>

////                                <div className="space-y-2">
////                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address</label>
////                                    <div className="relative">
////                                        <input
////                                            type="email"
////                                            id="email"
////                                            name="email"
////                                            value={formData.email}
////                                            onChange={handleChange}
////                                            required
////                                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                     focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200
////                                                     hover:border-gray-300"
////                                            placeholder="Enter your email"
////                                        />
////                                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
////                                        </svg>
////                                    </div>
////                                </div>

////                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
////                                    <div className="space-y-2">
////                                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
////                                        <div className="relative">
////                                            <input
////                                                type="password"
////                                                id="password"
////                                                name="password"
////                                                value={formData.password}
////                                                onChange={handleChange}
////                                                required
////                                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                         focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200
////                                                         hover:border-gray-300"
////                                                placeholder="Create password"
////                                            />
////                                        </div>
////                                    </div>

////                                    <div className="space-y-2">
////                                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700">Confirm Password</label>
////                                        <div className="relative">
////                                            <input
////                                                type="password"
////                                                id="confirmPassword"
////                                                name="confirmPassword"
////                                                value={formData.confirmPassword}
////                                                onChange={handleChange}
////                                                required
////                                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                         focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200
////                                                         hover:border-gray-300"
////                                                placeholder="Confirm password"
////                                            />
////                                        </div>
////                                    </div>
////                                </div>
////                            </div>

////                            <label className="flex items-start space-x-3 cursor-pointer">
////                                <input
////                                    type="checkbox"
////                                    name="agreeTerms"
////                                    checked={formData.agreeTerms}
////                                    onChange={handleChange}
////                                    className="w-4 h-4 text-purple-500 border-gray-300 rounded focus:ring-purple-500/50 mt-1"
////                                />
////                                <span className="text-sm text-gray-600">
////                                    I agree to the{' '}
////                                    <a href="#" className="text-purple-500 hover:text-purple-600 font-medium transition-colors duration-200">
////                                        Terms of Service
////                                    </a>{' '}
////                                    and{' '}
////                                    <a href="#" className="text-purple-500 hover:text-purple-600 font-medium transition-colors duration-200">
////                                        Privacy Policy
////                                    </a>
////                                </span>
////                            </label>

////                            <button
////                                type="submit"
////                                disabled={loading}
////                                className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl
////                                         shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200
////                                         focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:ring-offset-2
////                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
////                            >
////                                {loading ? (
////                                    <div className="flex items-center justify-center space-x-2">
////                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
////                                        <span>Creating Account...</span>
////                                    </div>
////                                ) : (
////                                    'Create Account'
////                                )}
////                            </button>

////                            <div className="relative my-6">
////                                <div className="absolute inset-0 flex items-center">
////                                    <div className="w-full border-t border-gray-200"></div>
////                                </div>
////                                <div className="relative flex justify-center text-sm">
////                                    <span className="px-2 bg-white text-gray-500">Already have an account?</span>
////                                </div>
////                            </div>

////                            <Link
////                                to="/login"
////                                className="w-full py-3 px-6 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl
////                                         hover:border-purple-500 hover:text-purple-500 transition-all duration-200
////                                         flex items-center justify-center space-x-2"
////                            >
////                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
////                                </svg>
////                                <span>Sign in to your account</span>
////                            </Link>
////                        </form>
////                    </div>
////                </div>
////            </div>
////        </div>
////    );
////};

////export default RegisterPage;


//import React, { useState } from 'react';
//import { useNavigate, Link } from 'react-router-dom';
//import { register } from '../api/authService';

//const RegisterPage = () => {
//    const [formData, setFormData] = useState({
//        username: '',
//        email: '',
//        password: '',
//        confirmPassword: '',
//        agreeTerms: false
//    });
//    const [error, setError] = useState('');
//    const [loading, setLoading] = useState(false);

//    const navigate = useNavigate();

//    const handleChange = (e) => {
//        const { name, value, type, checked } = e.target;
//        setFormData(prev => ({
//            ...prev,
//            [name]: type === 'checkbox' ? checked : value
//        }));
//    };

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        if (formData.password !== formData.confirmPassword) {
//            setError('Passwords do not match');
//            return;
//        }
//        if (!formData.agreeTerms) {
//            setError('Please agree to the terms and conditions');
//            return;
//        }

//        setLoading(true);
//        setError('');
//        try {
//            await register(formData.username, formData.email, formData.password, formData.confirmPassword);
//            alert('Account created successfully! Please log in.');
//            navigate('/login');
//        } catch (err) {
//            setError(err.message || 'Registration failed. The email may already be in use.');
//        } finally {
//            setLoading(false);
//        }
//    };

//    return (
//        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-purple-900/20 flex items-center justify-center p-4 transition-colors duration-300">
//            <div className="w-full max-w-6xl mx-auto">
//                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-gray-700/20">

//                    {/* Left Side: Image & Content */}
//                    <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-purple-500 to-pink-600">
//                        <div className="absolute inset-0 bg-black/10"></div>
//                        <img
//                            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
//                            alt="Community collaboration"
//                            className="w-full h-full object-cover mix-blend-overlay"
//                        />
//                        <div className="absolute inset-0 flex items-center justify-center p-12">
//                            <div className="text-center text-white">
//                                <h3 className="text-4xl font-bold mb-6 drop-shadow-lg">Start Your Journey</h3>
//                                <p className="text-xl opacity-95 drop-shadow-md max-w-md">
//                                    Join thousands of users who share their stories and connect with others.
//                                </p>
//                            </div>
//                        </div>
//                    </div>

//                    {/* Right Side: Form */}
//                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
//                        <div className="text-center mb-8">
//                            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/30">
//                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
//                                </svg>
//                            </div>
//                            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent mb-4">
//                                Create Account
//                            </h2>
//                            <p className="text-gray-600 dark:text-gray-400 text-lg">Join our community today</p>
//                        </div>

//                        <form onSubmit={handleSubmit} className="space-y-6">
//                            {error && (
//                                <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-2xl animate-shake" role="alert">
//                                    <div className="flex items-center">
//                                        <svg className="w-5 h-5 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
//                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//                                        </svg>
//                                        <span className="text-red-700 dark:text-red-400 font-medium">{error}</span>
//                                    </div>
//                                </div>
//                            )}

//                            <div className="grid grid-cols-1 gap-6">
//                                <div>
//                                    <label htmlFor="username" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Username</label>
//                                    <div className="relative">
//                                        <input
//                                            type="text"
//                                            id="username"
//                                            name="username"
//                                            value={formData.username}
//                                            onChange={handleChange}
//                                            required
//                                            className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                     focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200
//                                                     hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                            placeholder="Choose a username"
//                                        />
//                                        <svg className="w-5 h-5 text-gray-400 absolute right-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                                        </svg>
//                                    </div>
//                                </div>

//                                <div>
//                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
//                                    <div className="relative">
//                                        <input
//                                            type="email"
//                                            id="email"
//                                            name="email"
//                                            value={formData.email}
//                                            onChange={handleChange}
//                                            required
//                                            className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                     focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200
//                                                     hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                            placeholder="Enter your email"
//                                        />
//                                        <svg className="w-5 h-5 text-gray-400 absolute right-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
//                                        </svg>
//                                    </div>
//                                </div>

//                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                    <div>
//                                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
//                                        <div className="relative">
//                                            <input
//                                                type="password"
//                                                id="password"
//                                                name="password"
//                                                value={formData.password}
//                                                onChange={handleChange}
//                                                required
//                                                className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                         focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200
//                                                         hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                                placeholder="Create password"
//                                            />
//                                        </div>
//                                    </div>

//                                    <div>
//                                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Confirm Password</label>
//                                        <div className="relative">
//                                            <input
//                                                type="password"
//                                                id="confirmPassword"
//                                                name="confirmPassword"
//                                                value={formData.confirmPassword}
//                                                onChange={handleChange}
//                                                required
//                                                className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                         focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200
//                                                         hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                                placeholder="Confirm password"
//                                            />
//                                        </div>
//                                    </div>
//                                </div>
//                            </div>

//                            <label className="flex items-start space-x-4 cursor-pointer p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
//                                <input
//                                    type="checkbox"
//                                    name="agreeTerms"
//                                    checked={formData.agreeTerms}
//                                    onChange={handleChange}
//                                    className="w-5 h-5 text-purple-500 border-gray-300 dark:border-gray-600 rounded focus:ring-purple-500/50 mt-1 bg-white dark:bg-gray-700"
//                                />
//                                <span className="text-sm text-gray-600 dark:text-gray-400 flex-1">
//                                    I agree to the{' '}
//                                    <a href="#" className="text-purple-500 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">
//                                        Terms of Service
//                                    </a>{' '}
//                                    and{' '}
//                                    <a href="#" className="text-purple-500 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">
//                                        Privacy Policy
//                                    </a>
//                                </span>
//                            </label>

//                            <button
//                                type="submit"
//                                disabled={loading}
//                                className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-2xl
//                                         shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200
//                                         focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:ring-offset-2
//                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
//                            >
//                                {loading ? (
//                                    <div className="flex items-center justify-center space-x-3">
//                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                                        <span>Creating Account...</span>
//                                    </div>
//                                ) : (
//                                    'Create Account'
//                                )}
//                            </button>

//                            <div className="relative my-8">
//                                <div className="absolute inset-0 flex items-center">
//                                    <div className="w-full border-t border-gray-200 dark:border-gray-600"></div>
//                                </div>
//                                <div className="relative flex justify-center text-sm">
//                                    <span className="px-3 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">Already have an account?</span>
//                                </div>
//                            </div>

//                            <Link
//                                to="/login"
//                                className="w-full py-4 px-6 border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-2xl
//                                         hover:border-purple-500 hover:text-purple-500 dark:hover:border-purple-400 dark:hover:text-purple-400 transition-all duration-200
//                                         flex items-center justify-center space-x-3 bg-white dark:bg-gray-700 shadow-sm hover:shadow-md"
//                            >
//                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//                                </svg>
//                                <span>Sign in to your account</span>
//                            </Link>
//                        </form>
//                    </div>
//                </div>
//            </div>
//        </div>
//    );
//};

//export default RegisterPage;

// src/pages/RegisterPage.jsx


// src/pages/RegisterPage.js



// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/authService';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (!formData.agreeTerms) {
            setError('Please agree to the terms and conditions');
            return;
        }

        setLoading(true);
        setError('');
        try {
            await register(formData.username, formData.email, formData.password, formData.confirmPassword);
            alert('Account created successfully! Please log in.');
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed. The email may already be in use.');
        } finally {
            setLoading(false);
        }
    };

    // ”‰⁄ „œ Indigo 600 ﬂ‹ Primary Ê Pink 600 ﬂ‹ Secondary
    const primary = 'indigo'; // Indigo-600
    const secondary = 'pink'; // Pink-600

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
                <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row-reverse border border-gray-100">

                    {/* Left Side (Image & Content) - Reversed order for Registration layout */}
                    <div className={`hidden md:block md:w-1/2 relative bg-gradient-to-br from-${primary}-600 to-${secondary}-600`}>
                        <div className="absolute inset-0 bg-black/30"></div>
                        <img
                            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                            alt="Community collaboration"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center p-12">
                            <div className="text-center text-white">
                                <h3 className="text-4xl font-extrabold mb-4 drop-shadow-lg">Start Your Journey</h3>
                                <p className="text-xl opacity-95 drop-shadow-md max-w-md">
                                    Join thousands of users who share their stories and connect with others.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="text-center mb-8">
                            {/* «·√ÌﬁÊ‰… */}
                            <div className={`w-16 h-16 bg-gradient-to-r from-${primary}-600 to-${secondary}-600 rounded-full flex items-center justify-center mx-auto mb-4
                                            shadow-xl shadow-${primary}-500/30 transform hover:scale-105 transition-transform duration-300`}>
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                            </div>
                            <h2 className={`text-4xl font-extrabold bg-gradient-to-r from-${primary}-600 to-${secondary}-600 bg-clip-text text-transparent mb-3 tracking-tight`}>
                                Create Account
                            </h2>
                            <p className="text-gray-600 text-lg">Join our community today</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {error && (
                                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl shadow-md" role="alert">
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-red-700 font-medium text-sm">{error}</span>
                                    </div>
                                </div>
                            )}

                            {/* Inputs Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Username */}
                                <div>
                                    <label htmlFor="username" className="block text-sm font-semibold text-gray-700">Username</label>
                                    <input
                                        type="text"
                                        id="username"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300`}
                                        placeholder="Choose a username"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300`}
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Password */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300`}
                                        placeholder="Create password"
                                    />
                                </div>
                                {/* Confirm Password */}
                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700">Confirm Password</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300`}
                                        placeholder="Confirm password"
                                    />
                                </div>
                            </div>

                            {/* Terms and Conditions */}
                            <label className="flex items-start space-x-3 cursor-pointer pt-2">
                                <input
                                    type="checkbox"
                                    name="agreeTerms"
                                    checked={formData.agreeTerms}
                                    onChange={handleChange}
                                    className={`w-4 h-4 text-${primary}-600 border-gray-300 rounded focus:ring-${primary}-500/50 mt-1`}
                                />
                                <span className="text-sm text-gray-600 flex-1">
                                    I agree to the{' '}
                                    <a href="#" className={`text-${primary}-600 hover:text-${secondary}-600 font-medium transition-colors`}>
                                        Terms of Service
                                    </a>{' '}
                                    and{' '}
                                    <a href="#" className={`text-${primary}-600 hover:text-${secondary}-600 font-medium transition-colors`}>
                                        Privacy Policy
                                    </a>
                                </span>
                            </label>

                            {/* Create Account Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 px-6 bg-gradient-to-r from-${primary}-600 to-${secondary}-600 text-white font-semibold rounded-xl
                                         shadow-lg shadow-${primary}-500/40 hover:shadow-2xl hover:shadow-${primary}-500/50 transform hover:-translate-y-1 transition-all duration-300
                                         focus:outline-none focus:ring-4 focus:ring-${primary}-500/40 focus:ring-offset-2
                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg`}
                            >
                                {loading ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Creating Account...</span>
                                    </div>
                                ) : (
                                    'Create Account'
                                )}
                            </button>

                            {/* Separator */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">Already have an account?</span>
                                </div>
                            </div>

                            {/* Sign In Link Button */}
                            <Link
                                to="/login"
                                className={`w-full py-3 px-6 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl
                                         hover:border-${primary}-500 hover:text-${primary}-600 transition-all duration-300
                                         flex items-center justify-center space-x-2 shadow-sm hover:shadow-md`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                <span>Sign in to your account</span>
                            </Link>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;  