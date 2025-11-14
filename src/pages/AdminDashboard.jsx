//// src/pages/AdminDashboard.js
///* eslint-disable no-unused-vars */


//import React, { useState, useEffect, useCallback } from 'react';
//import { Link } from 'react-router-dom';

//// Import all necessary API services
//import { getAllCategories, createCategory, updateCategory, deleteCategory } from '../api/categoryService';
//import { getAllArticles, deleteArticle } from '../api/articleService';
//import { getAllComments, deleteComment } from '../api/commentService';

//// A reusable modal component for forms
//const Modal = ({ children, isOpen, onClose }) => {
//    if (!isOpen) return null;
//    return (
//        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
//            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md relative">
//                <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
//                {children}
//            </div>
//        </div>
//    );
//};

//// Category Management Component
//const CategoryManager = () => {
//    const [categories, setCategories] = useState([]);
//    const [isLoading, setIsLoading] = useState(false);
//    const [isModalOpen, setIsModalOpen] = useState(false);
//    const [currentCategory, setCurrentCategory] = useState({ id: null, categoryName: '', description: '' });

//    const fetchCategories = useCallback(async () => {
//        setIsLoading(true);
//        try {
//            const res = await getAllCategories();
//            if (res.success) setCategories(res.data);
//        } catch (error) {
//            console.error("Failed to fetch categories", error);
//        } finally {
//            setIsLoading(false);
//        }
//    }, []);

//    useEffect(() => {
//        fetchCategories();
//    }, [fetchCategories]);

//    const handleOpenModal = (category = null) => {
//        setCurrentCategory(category ? { ...category } : { id: null, categoryName: '', description: '' });
//        setIsModalOpen(true);
//    };

//    const handleCloseModal = () => {
//        setIsModalOpen(false);
//    };

//    const handleChange = (e) => {
//        const { name, value } = e.target;
//        setCurrentCategory(prev => ({ ...prev, [name]: value }));
//    };

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        const isEditing = !!currentCategory.id;
//        try {
//            if (isEditing) {
//                await updateCategory(currentCategory.id, { categoryName: currentCategory.categoryName, description: currentCategory.description });
//            } else {
//                await createCategory({ categoryName: currentCategory.categoryName, description: currentCategory.description });
//            }
//            fetchCategories();
//            handleCloseModal();
//        } catch (error) {
//            alert(`Failed to ${isEditing ? 'update' : 'create'} category.`);

//        }
//    };

//    const handleDelete = async (id) => {
//        if (window.confirm('Are you sure you want to delete this category? This might affect articles linked to it.')) {
//            try {
//                await deleteCategory(id);
//                fetchCategories();
//            } catch (error) {
//                alert('Failed to delete category.');
//            }
//        }
//    };

//    return (
//        <div>
//            <div className="flex justify-between items-center mb-4">
//                <h3 className="text-xl font-semibold">Manage Categories</h3>
//                <button onClick={() => handleOpenModal()} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Add New</button>
//            </div>
//            {isLoading ? <p>Loading...</p> : (
//                <div className="overflow-x-auto">
//                    <table className="min-w-full bg-white border">
//                        <thead className="bg-gray-100">
//                            <tr>
//                                <th className="py-2 px-4 border-b">Name</th>
//                                <th className="py-2 px-4 border-b">Description</th>
//                                <th className="py-2 px-4 border-b">Actions</th>
//                            </tr>
//                        </thead>
//                        <tbody>
//                            {categories.map(cat => (
//                                <tr key={cat.id}>
//                                    <td className="py-2 px-4 border-b">{cat.categoryName}</td>
//                                    <td className="py-2 px-4 border-b">{cat.description}</td>
//                                    <td className="py-2 px-4 border-b space-x-2">
//                                        <button onClick={() => handleOpenModal(cat)} className="text-blue-500 hover:underline">Edit</button>
//                                        <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:underline">Delete</button>
//                                    </td>
//                                </tr>
//                            ))}
//                        </tbody>
//                    </table>
//                </div>
//            )}
//            <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
//                <h2 className="text-2xl font-bold mb-4">{currentCategory.id ? 'Edit' : 'Add'} Category</h2>
//                <form onSubmit={handleSubmit}>
//                    <div className="mb-4">
//                        <label className="block text-gray-700">Name</label>
//                        <input type="text" name="categoryName" value={currentCategory.categoryName} onChange={handleChange} className="w-full p-2 border rounded" required />
//                    </div>
//                    <div className="mb-4">
//                        <label className="block text-gray-700">Description</label>
//                        <textarea name="description" value={currentCategory.description} onChange={handleChange} className="w-full p-2 border rounded" required></textarea>
//                    </div>
//                    <div className="flex justify-end space-x-2">
//                        <button type="button" onClick={handleCloseModal} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
//                        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">{currentCategory.id ? 'Update' : 'Create'}</button>
//                    </div>
//                </form>
//            </Modal>
//        </div>
//    );
//};

//// Main AdminDashboard Component
//const AdminDashboard = () => {
//    const [activeTab, setActiveTab] = useState('categories');
//    const [data, setData] = useState({ articles: [], comments: [] });
//    const [loading, setLoading] = useState(true);

//    const fetchData = useCallback(async () => {
//        try {
//            setLoading(true);
//            const [articlesRes, commentsRes] = await Promise.all([
//                getAllArticles(),
//                getAllComments()
//            ]);
//            setData({
//                articles: articlesRes.success ? articlesRes.data : [],
//                comments: commentsRes.success ? commentsRes.data : [],
//            });
//        } catch (error) {
//            console.error("Failed to load dashboard data", error);
//        } finally {
//            setLoading(false);
//        }
//    }, []);

//    useEffect(() => {
//        fetchData();
//    }, [fetchData]);

//    const handleDeleteArticle = async (id) => {
//        if (window.confirm('Are you sure you want to delete this article?')) {
//            try {
//                await deleteArticle(id);
//                fetchData();
//            } catch (error) {
//                alert('Failed to delete article.');
//            }
//        }
//    };

//    const handleDeleteComment = async (id) => {
//        if (window.confirm('Are you sure you want to delete this comment?')) {
//            try {
//                await deleteComment(id);
//                fetchData();
//            } catch (error) {
//                alert('Failed to delete comment.');
//            }
//        }
//    };


//    const renderContent = () => {
//        switch (activeTab) {
//            case 'articles':
//                return (
//                    <div>
//                        <h3 className="text-xl font-semibold mb-4">Manage Articles</h3>
//                        <div className="overflow-x-auto">
//                            <table className="min-w-full bg-white border">
//                                <thead className="bg-gray-100">
//                                    <tr>
//                                        <th className="py-2 px-4 border-b">Title</th>
//                                        <th className="py-2 px-4 border-b">Author</th>
//                                        <th className="py-2 px-4 border-b">Category</th>
//                                        <th className="py-2 px-4 border-b">Created At</th>
//                                        <th className="py-2 px-4 border-b">Actions</th>
//                                    </tr>
//                                </thead>
//                                <tbody>
//                                    {data.articles.map(article => (
//                                        <tr key={article.id}>
//                                            <td className="py-2 px-4 border-b">{article.title}</td>
//                                            <td className="py-2 px-4 border-b">{article.userName}</td>
//                                            <td className="py-2 px-4 border-b">{article.categoryName}</td>
//                                            <td className="py-2 px-4 border-b">{new Date(article.createdDate).toLocaleDateString()}</td>
//                                            <td className="py-2 px-4 border-b space-x-2">
//                                                <Link to={`/article/${article.id}`} className="text-green-500 hover:underline">View</Link>
//                                                <Link to={`/edit-article/${article.id}`} className="text-blue-500 hover:underline">Edit</Link>
//                                                <button onClick={() => handleDeleteArticle(article.id)} className="text-red-500 hover:underline">Delete</button>
//                                            </td>
//                                        </tr>
//                                    ))}
//                                </tbody>
//                            </table>
//                        </div>
//                    </div>
//                );
//            case 'comments':
//                return (
//                    <div>
//                        <h3 className="text-xl font-semibold mb-4">Manage Comments</h3>
//                        <div className="overflow-x-auto">
//                            <table className="min-w-full bg-white border">
//                                <thead className="bg-gray-100">
//                                    <tr>
//                                        <th className="py-2 px-4 border-b">Content</th>
//                                        <th className="py-2 px-4 border-b">Author</th>
//                                        <th className="py-2 px-4 border-b">Article Title</th>
//                                        <th className="py-2 px-4 border-b">Created At</th>
//                                        <th className="py-2 px-4 border-b">Actions</th>
//                                    </tr>
//                                </thead>
//                                <tbody>
//                                    {data.comments.map(comment => (
//                                        <tr key={comment.id}>
//                                            <td className="py-2 px-4 border-b">{comment.content}</td>
//                                            <td className="py-2 px-4 border-b">{comment.userName}</td>
//                                            <td className="py-2 px-4 border-b">
//                                                <Link to={`/article/${comment.articleID}`} className="hover:underline text-indigo-600">
//                                                    {/* This assumes article title is available, if not, show ID */}
//                                                    Article Link
//                                                </Link>
//                                            </td>
//                                            <td className="py-2 px-4 border-b">{new Date(comment.createdAt).toLocaleDateString()}</td>
//                                            <td className="py-2 px-4 border-b">
//                                                <button onClick={() => handleDeleteComment(comment.id)} className="text-red-500 hover:underline">Delete</button>
//                                            </td>
//                                        </tr>
//                                    ))}
//                                </tbody>
//                            </table>
//                        </div>
//                    </div>
//                );
//            case 'categories':
//            default:
//                return <CategoryManager />;
//        }
//    };

//    return (
//        <div className="bg-white p-8 rounded-lg shadow-lg">
//            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
//            <div className="border-b mb-6">
//                <nav className="flex space-x-4">
//                    <button onClick={() => setActiveTab('categories')} className={`py-2 px-4 font-medium ${activeTab === 'categories' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
//                        Categories
//                    </button>
//                    <button onClick={() => setActiveTab('articles')} className={`py-2 px-4 font-medium ${activeTab === 'articles' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
//                        Articles
//                    </button>
//                    <button onClick={() => setActiveTab('comments')} className={`py-2 px-4 font-medium ${activeTab === 'comments' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
//                        Comments
//                    </button>
//                </nav>
//            </div>

//            {loading && activeTab !== 'categories' ? <p>Loading data...</p> : renderContent()}
//        </div>
//    );
//};

//export default AdminDashboard;
// src/pages/AdminDashboard.js
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

// Import all necessary API services
import { getAllCategories, createCategory, updateCategory, deleteCategory } from '../api/categoryService';
import { getAllArticles, deleteArticle } from '../api/articleService';
import { getAllComments, deleteComment } from '../api/commentService'; // تم تحديث الخدمة

// ... (مكون Modal لم يتغير)
const Modal = ({ children, isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md relative">
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                {children}
            </div>
        </div>
    );
};

// ... (مكون CategoryManager لم يتغير)
const CategoryManager = () => {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({ id: null, categoryName: '', description: '' });

    const fetchCategories = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await getAllCategories();
            if (res.success) setCategories(res.data);
        } catch (error) {
            console.error("Failed to fetch categories", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleOpenModal = (category = null) => {
        setCurrentCategory(category ? { ...category } : { id: null, categoryName: '', description: '' });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCurrentCategory(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isEditing = !!currentCategory.id;
        try {
            if (isEditing) {
                await updateCategory(currentCategory.id, { categoryName: currentCategory.categoryName, description: currentCategory.description });
            } else {
                await createCategory({ categoryName: currentCategory.categoryName, description: currentCategory.description });
            }
            fetchCategories();
            handleCloseModal();
        } catch (error) {
            alert(`Failed to ${isEditing ? 'update' : 'create'} category.`);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this category? This might affect articles linked to it.')) {
            try {
                await deleteCategory(id);
                fetchCategories();
            } catch (error) {
                alert('Failed to delete category.');
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Manage Categories</h3>
                <button onClick={() => handleOpenModal()} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Add New</button>
            </div>
            {isLoading ? <p>Loading...</p> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="py-2 px-4 border-b">Name</th>
                                <th className="py-2 px-4 border-b">Description</th>
                                <th className="py-2 px-4 border-b">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map(cat => (
                                <tr key={cat.id}>
                                    <td className="py-2 px-4 border-b">{cat.categoryName}</td>
                                    <td className="py-2 px-4 border-b">{cat.description}</td>
                                    <td className="py-2 px-4 border-b space-x-2">
                                        <button onClick={() => handleOpenModal(cat)} className="text-blue-500 hover:underline">Edit</button>
                                        <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
                <h2 className="text-2xl font-bold mb-4">{currentCategory.id ? 'Edit' : 'Add'} Category</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700">Name</label>
                        <input type="text" name="categoryName" value={currentCategory.categoryName} onChange={handleChange} className="w-full p-2 border rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Description</label>
                        <textarea name="description" value={currentCategory.description} onChange={handleChange} className="w-full p-2 border rounded" required></textarea>
                    </div>
                    <div className="flex justify-end space-x-2">
                        <button type="button" onClick={handleCloseModal} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">{currentCategory.id ? 'Update' : 'Create'}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

// Main AdminDashboard Component
const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('categories');
    const [data, setData] = useState({ articles: [], comments: [] });
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const [articlesRes, commentsRes] = await Promise.all([
                getAllArticles(),
                getAllComments()
            ]);
            setData({
                articles: articlesRes.success ? articlesRes.data : [],
                comments: commentsRes.success ? commentsRes.data : [],
            });
        } catch (error) {
            console.error("Failed to load dashboard data", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDeleteArticle = async (id) => {
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await deleteArticle(id);
                fetchData();
            } catch (error) {
                alert('Failed to delete article.');
            }
        }
    };

    // ==========================================================
    //  ✨ هذا الجزء متوافق مع الخدمة المحدثة ولا يحتاج تغيير 
    // ==========================================================
    const handleDeleteComment = async (id) => {
        if (window.confirm('Are you sure you want to delete this comment?')) {
            try {
                await deleteComment(id); // يستدعي الدالة المحدثة بشكل صحيح
                fetchData();
            } catch (error) {
                alert('Failed to delete comment.');
            }
        }
    };

    // ... (دالة renderContent وبقية المكون لم تتغير)
    const renderContent = () => {
        switch (activeTab) {
            case 'articles':
                return (
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Manage Articles</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="py-2 px-4 border-b">Title</th>
                                        <th className="py-2 px-4 border-b">Author</th>
                                        <th className="py-2 px-4 border-b">Category</th>
                                        <th className="py-2 px-4 border-b">Created At</th>
                                        <th className="py-2 px-4 border-b">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.articles.map(article => (
                                        <tr key={article.id}>
                                            <td className="py-2 px-4 border-b">{article.title}</td>
                                            <td className="py-2 px-4 border-b">{article.userName}</td>
                                            <td className="py-2 px-4 border-b">{article.categoryName}</td>
                                            <td className="py-2 px-4 border-b">{new Date(article.createdDate).toLocaleDateString()}</td>
                                            <td className="py-2 px-4 border-b space-x-2">
                                                <Link to={`/article/${article.id}`} className="text-green-500 hover:underline">View</Link>
                                                <Link to={`/edit-article/${article.id}`} className="text-blue-500 hover:underline">Edit</Link>
                                                <button onClick={() => handleDeleteArticle(article.id)} className="text-red-500 hover:underline">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            case 'comments':
                return (
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Manage Comments</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="py-2 px-4 border-b">Content</th>
                                        <th className="py-2 px-4 border-b">Author</th>
                                        <th className="py-2 px-4 border-b">Article Title</th>
                                        <th className="py-2 px-4 border-b">Created At</th>
                                        <th className="py-2 px-4 border-b">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.comments.map(comment => (
                                        <tr key={comment.id}>
                                            <td className="py-2 px-4 border-b">{comment.content}</td>
                                            <td className="py-2 px-4 border-b">{comment.userName}</td>
                                            <td className="py-2 px-4 border-b">
                                                <Link to={`/article/${comment.articleID}`} className="hover:underline text-indigo-600">
                                                    Article Link
                                                </Link>
                                            </td>
                                            <td className="py-2 px-4 border-b">{new Date(comment.createdAt).toLocaleDateString()}</td>
                                            <td className="py-2 px-4 border-b">
                                                <button onClick={() => handleDeleteComment(comment.id)} className="text-red-500 hover:underline">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            case 'categories':
            default:
                return <CategoryManager />;
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="border-b mb-6">
                <nav className="flex space-x-4">
                    <button onClick={() => setActiveTab('categories')} className={`py-2 px-4 font-medium ${activeTab === 'categories' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
                        Categories
                    </button>
                    <button onClick={() => setActiveTab('articles')} className={`py-2 px-4 font-medium ${activeTab === 'articles' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
                        Articles
                    </button>
                    <button onClick={() => setActiveTab('comments')} className={`py-2 px-4 font-medium ${activeTab === 'comments' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>
                        Comments
                    </button>
                </nav>
            </div>

            {loading && activeTab !== 'categories' ? <p>Loading data...</p> : renderContent()}
        </div>
    );

};

export default AdminDashboard;