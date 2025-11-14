

//import React from 'react';
//import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import { AuthProvider } from './context/AuthContext';


// //Components and Pages
//import ProtectedRoute from './components/ProtectedRoute';


//import LoginPage from './pages/LoginPage';
//import RegisterPage from './pages/RegisterPage';
//import CreateArticle from './pages/CreateArticle';


//function App() {
//    return (
//        <Router>

//                <AuthProvider>
//                    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">

//                        <main className="container mx-auto px-4 py-8">
//                            <Routes>
//                                {/* Public Routes */}

//                                <Route path="/" element={<LoginPage />} />
//                                <Route path="/register" element={<RegisterPage />} />

//                            <Route path="/createarticle" element={<CreateArticle />}/>

//                            </Routes>
//                        </main>
//                    </div>
//                </AuthProvider>

//        </Router>
//    );
//}

//export default App;



//// src/App.js
//import React from 'react';
//import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import { AuthProvider } from './context/AuthContext';

//// Components and Pages
//import Navbar from './components/Navbar';
//import Footer from './components/Footer';
//import HomePage from './pages/HomePage';
//import LoginPage from './pages/LoginPage'; // √‰  ﬁœ„ Â
//import RegisterPage from './pages/RegisterPage'; // √‰  ﬁœ„ Â
//import ArticleDetailsPage from './pages/ArticleDetailsPage';
//import CreateArticlePage from './pages/CreateArticlePage';
//import EditArticlePage from './pages/EditArticlePage';
//import AdminDashboard from './pages/AdminDashboard';
//import NotFoundPage from './pages/NotFoundPage';
//import ProtectedRoute from './components/ProtectedRoute';

//function App() {
//    return (
//        <AuthProvider>
//            <Router>
//                <div className="flex flex-col min-h-screen bg-gray-50">
//                    <Navbar />
//                    <main className="flex-grow container mx-auto px-4 py-8">
//                        <Routes>
//                            <Route path="/" element={<HomePage />} />
//                            <Route path="/login" element={<LoginPage />} />
//                            <Route path="/register" element={<RegisterPage />} />
//                            <Route path="/article/:id" element={<ArticleDetailsPage />} />

//                            {/* Protected Routes */}
//                            <Route element={<ProtectedRoute allowedRoles={['Admin', 'Writer']} />}>
//                                <Route path="/create-article" element={<CreateArticlePage />} />
//                                <Route path="/edit-article/:id" element={<EditArticlePage />} />
//                            </Route>

//                            <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
//                                <Route path="/admin" element={<AdminDashboard />} />
//                            </Route>

//                            <Route path="*" element={<NotFoundPage />} />
//                        </Routes>
//                    </main>
//                    <Footer />
//                </div>
//            </Router>
//        </AuthProvider>
//    );
//}

//export default App;



import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ArticleFormPage from './pages/ArticleFormPage';
import CategoryManagementPage from './pages/CategoryManagementPage';
import UserManagement from './pages/UserManagement';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import { ThemeProvider } from './context/ThemeContext';
function App() {
    return (
        <ThemeProvider>
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes with Layout */}
                    <Route element={<Layout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/articles/:id" element={<ArticleDetailPage />} />
                    </Route>

                    {/* Auth routes without Layout for a cleaner look */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="/articles/new" element={<ArticleFormPage />} />
                            <Route path="/articles/edit/:id" element={<ArticleFormPage />} />
                        </Route>
                    </Route>

                    {/* Admin Only Routes */}
                    <Route element={<ProtectedRoute adminOnly={true} />}>
                        <Route element={<Layout />}>
                            <Route path="/admin/users" element={<UserManagement />} />
                            <Route path="/admin/categories" element={<CategoryManagementPage /> }/>
                            {/*<Route path="/admin/categories" element={<CategoryManagementPage />} />*/}
                        </Route>
                    </Route>
                </Routes>
            </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;