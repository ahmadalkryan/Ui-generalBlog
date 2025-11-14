////// src/pages/LoginPage.js

////import React, { useState } from 'react';
////import { useNavigate, Link } from 'react-router-dom';
////import { useAuth } from '../context/AuthContext';
////import './AuthForm.css';

////const LoginPage = () => {
////    const [email, setEmail] = useState('');
////    const [password, setPassword] = useState('');
////    const [error, setError] = useState('');
////    const { login } = useAuth();
////    const navigate = useNavigate();

////    const handleSubmit = async (e) => {
////        e.preventDefault();
////        setError('');
////        try {
////            await login(email, password);
////            navigate('/'); // «·⁄Êœ… ≈·Ï «·’›Õ… «·—∆Ì”Ì… »⁄œ  ”ÃÌ· «·œŒÊ·
////        } catch (err) {
////            setError(err.message || '›‘·  ”ÃÌ· «·œŒÊ·. Ì—ÃÏ «· Õﬁﬁ „‰ »—Ìœﬂ «·≈·ﬂ —Ê‰Ì Êﬂ·„… «·„—Ê—.');
////        }
////    };

////    return (
////        <div className="auth-container">
////            <form className="auth-form" onSubmit={handleSubmit}>
////                <h2> ”ÃÌ· «·œŒÊ·</h2>
////                {error && <p className="error-message">{error}</p>}
////                <div className="form-group">
////                    <label htmlFor="email">Email </label>
////                    <input
////                        type="email"
////                        id="email"
////                        value={email}
////                        onChange={(e) => setEmail(e.target.value)}
////                        required
////                    />
////                </div>
////                <div className="form-group">
////                    <label htmlFor="password"> Password</label>
////                    <input
////                        type="password"
////                        id="password"
////                        value={password}
////                        onChange={(e) => setPassword(e.target.value)}
////                        required
////                    />
////                </div>
////                <button type="submit" className="auth-button">Login</button>
////                <p className="auth-switch">
////                    don't hava account <Link to="/register">Register</Link>
////                </p>
////            </form>
////        </div>
////    );
////};

////export default LoginPage;





//// src/pages/LoginPage.js
////import React, { useState } from 'react';
////import { useNavigate, Link } from 'react-router-dom';
////import { login } from '../api/authService';
////import { useAuth } from '../context/AuthContext';

////const LoginPage = () => {
////    const [email, setEmail] = useState('');
////    const [password, setPassword] = useState('');
////    const [error, setError] = useState('');
////    const [loading, setLoading] = useState(false);

////    const navigate = useNavigate();
////    const { handleLogin } = useAuth();

////    const handleSubmit = async (e) => {
////        e.preventDefault();
////        setLoading(true);
////        setError('');
////        try {
////            await login(email, password);
////            handleLogin();
////            navigate('/');
////        } catch (err) {
////            setError(err.Message || 'Login failed. Please check your credentials.');
////        } finally {
////            setLoading(false);
////        }
////    };

////    return (
////        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 px-4">
////            <div className="w-full max-w-4xl mx-auto">
////                <div className="bg-white shadow-2xl rounded-lg flex flex-col md:flex-row">

////                    {/* Left Side: Form */}
////                    <div className="w-full md:w-1/2 p-8 sm:p-12">
////                        <h2 className="text-3xl font-bold text-dark text-center mb-2">Welcome Back!</h2>
////                        <p className="text-center text-text-light mb-8">Login to continue to your account.</p>

////                        <form onSubmit={handleSubmit} className="space-y-6">
////                            {error && (
////                                <div className="bg-red-100 border border-red-400 text-danger px-4 py-3 rounded-lg relative" role="alert">
////                                    <span className="block sm:inline">{error}</span>
////                                </div>
////                            )}

////                            <div>
////                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
////                                <input
////                                    type="email"
////                                    id="email"
////                                    value={email}
////                                    onChange={(e) => setEmail(e.target.value)}
////                                    required
////                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
////                                               focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
////                                />
////                            </div>

////                            <div>
////                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
////                                <input
////                                    type="password"
////                                    id="password"
////                                    value={password}
////                                    onChange={(e) => setPassword(e.target.value)}
////                                    required
////                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
////                                               focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
////                                />
////                            </div>

////                            <button
////                                type="submit"
////                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400 transition-colors"
////                                disabled={loading}
////                            >
////                                {loading ? 'Logging in...' : 'Login'}
////                            </button>

////                            <p className="text-center text-sm text-gray-600">
////                                Don't have an account?{' '}
////                                <Link to="/register" className="font-medium text-primary hover:text-secondary">
////                                    Register here
////                                </Link>
////                            </p>
////                        </form>
////                    </div>

////                    {/* Right Side: Image */}
////                    <div className="hidden md:block md:w-1/2 rounded-r-lg">
////                        <img
////                            src="https://source.unsplash.com/random/800x1000?blog,writing"
////                            alt="Login illustration"
////                            className="w-full h-full object-cover rounded-r-lg"
////                        />
////                    </div>

////                </div>
////            </div>
////        </div>
////    );
////};

////export default LoginPage;

////import React, { useState } from 'react';
////import { useNavigate, Link } from 'react-router-dom';
////import { login } from '../api/authService';
////import { useAuth } from '../context/AuthContext';

////const LoginPage = () => {
////    const [email, setEmail] = useState('');
////    const [password, setPassword] = useState('');
////    const [error, setError] = useState('');
////    const [loading, setLoading] = useState(false);
////    const [rememberMe, setRememberMe] = useState(false);

////    const navigate = useNavigate();
////    const { handleLogin } = useAuth();

////    const handleSubmit = async (e) => {
////        e.preventDefault();
////        setLoading(true);
////        setError('');
////        try {
////            await login(email, password);
////            handleLogin();
////            navigate('/');
////        } catch (err) {
////            setError(err.message || 'Login failed. Please check your credentials.');
////        } finally {
////            setLoading(false);
////        }
////    };

////    return (
////        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
////            <div className="w-full max-w-6xl mx-auto">
////                <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row border border-white/20">

////                    {/* Left Side: Form */}
////                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
////                        <div className="text-center mb-8">
////                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
////                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
////                                </svg>
////                            </div>
////                            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
////                                Welcome Back
////                            </h2>
////                            <p className="text-gray-600 text-lg">Sign in to continue your journey</p>
////                        </div>

////                        <form onSubmit={handleSubmit} className="space-y-6">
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

////                            <div className="space-y-2">
////                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address</label>
////                                <div className="relative">
////                                    <input
////                                        type="email"
////                                        id="email"
////                                        value={email}
////                                        onChange={(e) => setEmail(e.target.value)}
////                                        required
////                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200
////                                                 hover:border-gray-300"
////                                        placeholder="Enter your email"
////                                    />
////                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
////                                    </svg>
////                                </div>
////                            </div>

////                            <div className="space-y-2">
////                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
////                                <div className="relative">
////                                    <input
////                                        type="password"
////                                        id="password"
////                                        value={password}
////                                        onChange={(e) => setPassword(e.target.value)}
////                                        required
////                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
////                                                 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200
////                                                 hover:border-gray-300"
////                                        placeholder="Enter your password"
////                                    />
////                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
////                                    </svg>
////                                </div>
////                            </div>

////                            <div className="flex items-center justify-between">
////                                <label className="flex items-center space-x-2 cursor-pointer">
////                                    <input
////                                        type="checkbox"
////                                        checked={rememberMe}
////                                        onChange={(e) => setRememberMe(e.target.checked)}
////                                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary/50"
////                                    />
////                                    <span className="text-sm text-gray-600">Remember me</span>
////                                </label>
////                                <a href="#" className="text-sm text-primary hover:text-secondary font-medium transition-colors duration-200">
////                                    Forgot password?
////                                </a>
////                            </div>

////                            <button
////                                type="submit"
////                                disabled={loading}
////                                className="w-full py-4 px-6 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl
////                                         shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200
////                                         focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2
////                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
////                            >
////                                {loading ? (
////                                    <div className="flex items-center justify-center space-x-2">
////                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
////                                        <span>Signing in...</span>
////                                    </div>
////                                ) : (
////                                    'Sign In'
////                                )}
////                            </button>

////                            <div className="relative my-6">
////                                <div className="absolute inset-0 flex items-center">
////                                    <div className="w-full border-t border-gray-200"></div>
////                                </div>
////                                <div className="relative flex justify-center text-sm">
////                                    <span className="px-2 bg-white text-gray-500">New to our platform?</span>
////                                </div>
////                            </div>

////                            <Link
////                                to="/register"
////                                className="w-full py-3 px-6 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl
////                                         hover:border-primary hover:text-primary transition-all duration-200
////                                         flex items-center justify-center space-x-2"
////                            >
////                                <span>Create an account</span>
////                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
////                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
////                                </svg>
////                            </Link>
////                        </form>
////                    </div>

////                    {/* Right Side: Image & Content */}
////                    <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-primary to-secondary">
////                        <div className="absolute inset-0 bg-black/10"></div>
////                        <img
////                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
////                            alt="Team collaboration"
////                            className="w-full h-full object-cover mix-blend-overlay"
////                        />
////                        <div className="absolute inset-0 flex items-center justify-center p-12">
////                            <div className="text-center text-white">
////                                <h3 className="text-3xl font-bold mb-4">Join Our Community</h3>
////                                <p className="text-lg opacity-90">Connect with amazing people and share your stories with the world.</p>
////                            </div>
////                        </div>
////                    </div>
////                </div>
////            </div>
////        </div>
////    );
////};

////export default LoginPage;

//import React, { useState } from 'react';
//import { useNavigate, Link } from 'react-router-dom';
//import { login } from '../api/authService';
//import { useAuth } from '../context/AuthContext';

//// «› —÷ √‰ primary/secondary √·Ê«‰ «·⁄·«„… «· Ã«—Ì… ›Ì „·› tailwind.config.js

//const LoginPage = () => {
//    const [email, setEmail] = useState('');
//    const [password, setPassword] = useState('');
//    const [error, setError] = useState('');
//    const [loading, setLoading] = useState(false);
//    const [rememberMe, setRememberMe] = useState(false);

//    const navigate = useNavigate();
//    const { handleLogin } = useAuth();

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        setLoading(true);
//        setError('');
//        try {
//            await login(email, password);
//            handleLogin();
//            navigate('/');
//        } catch (err) {
//            setError(err.message || 'Login failed. Please check your credentials.');
//        } finally {
//            setLoading(false);
//        }
//    };

//    return (
//        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
//            <div className="w-full max-w-6xl mx-auto">
//                <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row border border-white/20">

//                    {/* Left Side: Form */}
//                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
//                        <div className="text-center mb-8">
//                            {/* «·√ÌﬁÊ‰… «·„ıÕ”¯Û‰… */}
//                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4
//                                            shadow-xl shadow-primary/30 transform hover:scale-105 transition-transform duration-300">
//                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                                </svg>
//                            </div>
//                            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3 tracking-tight">
//                                Welcome Back
//                            </h2>
//                            <p className="text-gray-600 text-lg">Securely sign in to your dashboard</p>
//                        </div>

//                        <form onSubmit={handleSubmit} className="space-y-6">
//                            {/* —”«·… «·Œÿ√ «·„ıÕ”¯Û‰… */}
//                            {error && (
//                                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-md" role="alert">
//                                    <div className="flex items-center">
//                                        <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                                        </svg>
//                                        <span className="text-red-700 font-medium text-sm">{error}</span>
//                                    </div>
//                                </div>
//                            )}

//                            <div className="space-y-2">
//                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address</label>
//                                <div className="relative">
//                                    <input
//                                        type="email"
//                                        id="email"
//                                        value={email}
//                                        onChange={(e) => setEmail(e.target.value)}
//                                        required
//                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
//                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-primary/50 transition-all duration-300
//                                                 hover:border-gray-300 shadow-sm"
//                                        placeholder="Enter your email"
//                                    />
//                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
//                                    </svg>
//                                </div>
//                            </div>

//                            <div className="space-y-2">
//                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
//                                <div className="relative">
//                                    <input
//                                        type="password"
//                                        id="password"
//                                        value={password}
//                                        onChange={(e) => setPassword(e.target.value)}
//                                        required
//                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400
//                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-primary/50 transition-all duration-300
//                                                 hover:border-gray-300 shadow-sm"
//                                        placeholder="Enter your password"
//                                    />
//                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                                    </svg>
//                                </div>
//                            </div>

//                            <div className="flex items-center justify-between">
//                                <label className="flex items-center space-x-2 cursor-pointer">
//                                    <input
//                                        type="checkbox"
//                                        checked={rememberMe}
//                                        onChange={(e) => setRememberMe(e.target.checked)}
//                                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary/50"
//                                    />
//                                    <span className="text-sm text-gray-600">Remember me</span>
//                                </label>
//                                <a href="#" className="text-sm text-primary hover:text-secondary font-medium transition-colors duration-200">
//                                    Forgot password?
//                                </a>
//                            </div>

//                            {/* “—  ”ÃÌ· «·œŒÊ· «·„ıÕ”¯Û‰ */}
//                            <button
//                                type="submit"
//                                disabled={loading}
//                                className="w-full py-4 px-6 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl
//                                         shadow-lg shadow-primary/40 hover:shadow-2xl hover:shadow-primary/50 transform hover:-translate-y-1 transition-all duration-300
//                                         focus:outline-none focus:ring-4 focus:ring-primary/40 focus:ring-offset-2
//                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
//                            >
//                                {loading ? (
//                                    <div className="flex items-center justify-center space-x-2">
//                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                                        <span>Authenticating...</span>
//                                    </div>
//                                ) : (
//                                    'Sign In Securely' //  €ÌÌ— «·‰’
//                                )}
//                            </button>

//                            <div className="relative my-6">
//                                <div className="absolute inset-0 flex items-center">
//                                    <div className="w-full border-t border-gray-200"></div>
//                                </div>
//                                <div className="relative flex justify-center text-sm">
//                                    <span className="px-2 bg-white/80 backdrop-blur-sm text-gray-500">New to our platform?</span>
//                                </div>
//                            </div>

//                            {/* “— ≈‰‘«¡ Õ”«» „ıÕ”¯Û‰ */}
//                            <Link
//                                to="/register"
//                                className="w-full py-3 px-6 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl
//                                         hover:border-primary hover:text-primary transition-all duration-300
//                                         flex items-center justify-center space-x-2 shadow-sm hover:shadow-md"
//                            >
//                                <span>Create an Account</span>
//                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                                </svg>
//                            </Link>
//                        </form>
//                    </div>

//                    {/* Right Side: Image & Content -  „  €ÌÌ— «·’Ê—… · ⁄ﬂ” „ŸÂ— √ﬂÀ— «Õ —«›Ì… */}
//                    <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-primary to-secondary">
//                        <div className="absolute inset-0 bg-black/30"></div> {/* “Ì«œ…  Ÿ·Ì· «·’Ê—… */}
//                        <img
//                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
//                            alt="Team collaboration and data security"
//                            className="w-full h-full object-cover" // ≈“«·… mix-blend-overlay
//                        />
//                        <div className="absolute inset-0 flex items-center justify-center p-12">
//                            <div className="text-center text-white">
//                                <h3 className="text-4xl font-extrabold mb-4 drop-shadow-lg">Unlock Your Potential</h3> {/* ÕÃ„ √ﬂ»— ÊŒÿ √€„ﬁ */}
//                                <p className="text-xl opacity-95 drop-shadow-md">Access your secure, personalized workspace and start creating.</p> {/*  €ÌÌ— «·‰’ ÊÕÃ„Â */}
//                            </div>
//                        </div>
//                    </div>
//                </div>
//            </div>
//        </div>
//    );
//};

//export default LoginPage;


//// src/pages/LoginPage.js
//import React, { useState } from 'react';
//import { useNavigate, Link } from 'react-router-dom';
//import { login } from '../api/authService';
//import { useAuth } from '../context/AuthContext';
////import { useTheme } from '../context/ThemeContext';

//const LoginPage = () => {
//    const [email, setEmail] = useState('');
//    const [password, setPassword] = useState('');
//    const [error, setError] = useState('');
//    const [loading, setLoading] = useState(false);
//    const [rememberMe, setRememberMe] = useState(false);

//    const navigate = useNavigate();
//    const { handleLogin } = useAuth();
//    //const { isDark } = useTheme();

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        setLoading(true);
//        setError('');
//        try {
//            await login(email, password);
//            handleLogin();
//            navigate('/');
//        } catch (err) {
//            setError(err.message || 'Login failed. Please check your credentials.');
//        } finally {
//            setLoading(false);
//        }
//    };

//    return (
//        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-300">
//            <div className="w-full max-w-6xl mx-auto">
//                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-gray-700/20">

//                    {/* Left Side: Form */}
//                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
//                        <div className="text-center mb-8">
//                            <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30 transform hover:scale-105 transition-transform duration-300">
//                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                                </svg>
//                            </div>
//                            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent mb-4">
//                                Welcome Back
//                            </h2>
//                            <p className="text-gray-600 dark:text-gray-400 text-lg">Sign in to continue your journey</p>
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

//                            <div className="space-y-4">
//                                <div>
//                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
//                                    <div className="relative">
//                                        <input
//                                            type="email"
//                                            id="email"
//                                            value={email}
//                                            onChange={(e) => setEmail(e.target.value)}
//                                            required
//                                            className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                     focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 focus:ring-4 focus:ring-primary-500/20 transition-all duration-200
//                                                     hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                            placeholder="Enter your email"
//                                        />
//                                        <svg className="w-5 h-5 text-gray-400 absolute right-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
//                                        </svg>
//                                    </div>
//                                </div>

//                                <div>
//                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
//                                    <div className="relative">
//                                        <input
//                                            type="password"
//                                            id="password"
//                                            value={password}
//                                            onChange={(e) => setPassword(e.target.value)}
//                                            required
//                                            className="w-full px-4 py-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
//                                                     focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 focus:ring-4 focus:ring-primary-500/20 transition-all duration-200
//                                                     hover:border-gray-300 dark:hover:border-gray-500 shadow-sm"
//                                            placeholder="Enter your password"
//                                        />
//                                        <svg className="w-5 h-5 text-gray-400 absolute right-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                                        </svg>
//                                    </div>
//                                </div>
//                            </div>

//                            <div className="flex items-center justify-between">
//                                <label className="flex items-center space-x-3 cursor-pointer">
//                                    <input
//                                        type="checkbox"
//                                        checked={rememberMe}
//                                        onChange={(e) => setRememberMe(e.target.checked)}
//                                        className="w-5 h-5 text-primary-500 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500/50 bg-white dark:bg-gray-700"
//                                    />
//                                    <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
//                                </label>
//                                <a href="#" className="text-sm text-primary-500 hover:text-secondary-500 font-medium transition-colors duration-200">
//                                    Forgot password?
//                                </a>
//                            </div>

//                            <button
//                                type="submit"
//                                disabled={loading}
//                                className="w-full py-4 px-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-2xl
//                                         shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200
//                                         focus:outline-none focus:ring-4 focus:ring-primary-500/20 focus:ring-offset-2
//                                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
//                            >
//                                {loading ? (
//                                    <div className="flex items-center justify-center space-x-3">
//                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                                        <span>Signing in...</span>
//                                    </div>
//                                ) : (
//                                    'Sign In'
//                                )}
//                            </button>

//                            <div className="relative my-8">
//                                <div className="absolute inset-0 flex items-center">
//                                    <div className="w-full border-t border-gray-200 dark:border-gray-600"></div>
//                                </div>
//                                <div className="relative flex justify-center text-sm">
//                                    <span className="px-3 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">New to our platform?</span>
//                                </div>
//                            </div>

//                            <Link
//                                to="/register"
//                                className="w-full py-4 px-6 border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-2xl
//                                         hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-400 dark:hover:text-primary-400 transition-all duration-200
//                                         flex items-center justify-center space-x-3 bg-white dark:bg-gray-700 shadow-sm hover:shadow-md"
//                            >
//                                <span>Create an Account</span>
//                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                                </svg>
//                            </Link>
//                        </form>
//                    </div>

//                    {/* Right Side: Image & Content */}
//                    <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-primary-500 to-secondary-500">
//                        <div className="absolute inset-0 bg-black/20"></div>
//                        <img
//                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
//                            alt="Team collaboration and data security"
//                            className="w-full h-full object-cover"
//                        />
//                        <div className="absolute inset-0 flex items-center justify-center p-12">
//                            <div className="text-center text-white">
//                                <h3 className="text-4xl font-bold mb-6 drop-shadow-lg">Unlock Your Potential</h3>
//                                <p className="text-xl opacity-95 drop-shadow-md max-w-md">
//                                    Access your secure, personalized workspace and start creating.
//                                </p>
//                            </div>
//                        </div>
//                    </div>
//                </div>
//            </div>
//        </div>
//    );
//};

//export default LoginPage;




// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/authService';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const navigate = useNavigate();
    const { handleLogin } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            // ﬁ„ » Œ“Ì‰ «· Êﬂ‰ Ê«·„” Œœ„ Ê«·—Ê· Â‰« ﬁ»· «· ÊÃÌÂ
            // («· AuthContext Ì›—÷ ⁄·Ìﬂ  Œ“Ì‰Â„ ›Ì localStorage ›Ì œ«·… handleLogin)
            await login(email, password);
            handleLogin();
            navigate('/');
        } catch (err) {
            // «” Œœ«„ —”«·… «·Œÿ√ «·Ê«—œ… „‰ API
            setError(err.message || 'Login failed. Please check your credentials.');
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
                <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row border border-gray-100">

                    {/* Left Side: Form */}
                    <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="text-center mb-8">
                            {/* «·√ÌﬁÊ‰… «·„ıÕ”¯Û‰… */}
                            <div className={`w-16 h-16 bg-gradient-to-r from-${primary}-600 to-${secondary}-600 rounded-full flex items-center justify-center mx-auto mb-4
                                            shadow-xl shadow-${primary}-500/30 transform hover:scale-105 transition-transform duration-300`}>
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h2 className={`text-4xl font-extrabold bg-gradient-to-r from-${primary}-600 to-${secondary}-600 bg-clip-text text-transparent mb-3 tracking-tight`}>
                                Welcome Back
                            </h2>
                            <p className="text-gray-600 text-lg">Securely sign in to your dashboard</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* —”«·… «·Œÿ√ «·„ıÕ”¯Û‰… */}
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

                            {/* Email Input */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300
                                                 hover:border-gray-400 shadow-sm`}
                                        placeholder="Enter your email"
                                    />
                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                    </svg>
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="space-y-2">
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className={`w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm placeholder-gray-400
                                                 focus:outline-none focus:border-transparent focus:ring-4 focus:ring-${primary}-500/50 transition-all duration-300
                                                 hover:border-gray-400 shadow-sm`}
                                        placeholder="Enter your password"
                                    />
                                    <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className={`w-4 h-4 text-${primary}-600 border-gray-300 rounded focus:ring-${primary}-500/50`}
                                    />
                                    <span className="text-sm text-gray-600">Remember me</span>
                                </label>
                                <a href="#" className={`text-sm text-${primary}-600 hover:text-${secondary}-600 font-medium transition-colors duration-200`}>
                                    Forgot password?
                                </a>
                            </div>

                            {/* “—  ”ÃÌ· «·œŒÊ· «·„ıÕ”¯Û‰ */}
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
                                        <span>Authenticating...</span>
                                    </div>
                                ) : (
                                    'Sign In Securely'
                                )}
                            </button>

                            {/* Separator */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">New to our platform?</span>
                                </div>
                            </div>

                            {/* “— ≈‰‘«¡ Õ”«» „ıÕ”¯Û‰ */}
                            <Link
                                to="/register"
                                className={`w-full py-3 px-6 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl
                                         hover:border-${primary}-500 hover:text-${primary}-600 transition-all duration-300
                                         flex items-center justify-center space-x-2 shadow-sm hover:shadow-md`}
                            >
                                <span>Create an Account</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        </form>
                    </div>

                    {/* Right Side: Image & Content */}
                    <div className={`hidden md:block md:w-1/2 relative bg-gradient-to-br from-${primary}-600 to-${secondary}-600`}>
                        <div className="absolute inset-0 bg-black/30"></div>
                        <img
                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                            alt="Team collaboration and data security"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center p-12">
                            <div className="text-center text-white">
                                <h3 className="text-4xl font-extrabold mb-4 drop-shadow-lg">Unlock Your Potential</h3>
                                <p className="text-xl opacity-95 drop-shadow-md">Access your secure, personalized workspace and start creating.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;