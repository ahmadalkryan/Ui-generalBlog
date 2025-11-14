//// src/pages/CategoryManagementPage.jsx
//import React, { useState, useEffect, useCallback } from 'react';
//import {
//    getAllCategories,
//    createCategory,
//    updateCategory,
//    deleteCategory
//} from '../api/categoryService';
//import { useAuth } from '../context/AuthContext';
//import Modal from '../components/Modal'; // Assuming a generic Modal component exists

//// Placeholder for a generic Modal component (create this in src/components/Modal.jsx)
//const Modal = ({ isOpen, onClose, title, children }) => {
//    if (!isOpen) return null;
//    return (
//        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-lg w-full m-4">
//                <div className="flex justify-between items-center border-b pb-4 mb-4">
//                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
//                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
//                        &times;
//                    </button>
//                </div>
//                {children}
//            </div>
//        </div>
//    );
//};
//// End of Modal Placeholder

//const CategoryManagementPage = () => {
//    const { isAdmin } = useAuth();
//    const [categories, setCategories] = useState([]);
//    const [loading, setLoading] = useState(true);
//    const [error, setError] = useState('');
//    const [isModalOpen, setIsModalOpen] = useState(false);
//    const [isSubmitting, setIsSubmitting] = useState(false);
//    const [currentCategory, setCurrentCategory] = useState({ id: null, categoryName: '', description: '' });

//    const fetchCategories = useCallback(async () => {
//        try {
//            const data = await getAllCategories();
//            setCategories(data);
//        } catch (err) {
//            setError('Failed to load categories.');
//        } finally {
//            setLoading(false);
//        }
//    }, []);

//    useEffect(() => {
//        fetchCategories();
//    }, [fetchCategories]);

//    if (!isAdmin) return <div className="text-center p-10 text-red-500 text-2xl">Access Denied: Admin required.</div>;
//    if (loading) return <div className="text-center p-10 text-xl">Loading Categories...</div>;

//    const openCreateModal = () => {
//        setCurrentCategory({ id: null, categoryName: '', description: '' });
//        setIsModalOpen(true);
//    };

//    const openEditModal = (category) => {
//        setCurrentCategory(category);
//        setIsModalOpen(true);
//    };

//    const handleFormChange = (e) => {
//        const { name, value } = e.target;
//        setCurrentCategory(prev => ({ ...prev, [name]: value }));
//    };

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        setIsSubmitting(true);
//        setError('');

//        const dataToSend = {
//            categoryName: currentCategory.categoryName,
//            description: currentCategory.description,
//        };

//        try {
//            if (currentCategory.id) {
//                // Update
//                await updateCategory(currentCategory.id, { id: currentCategory.id, ...dataToSend });
//                alert('Category updated successfully!');
//            } else {
//                // Create
//                await createCategory(dataToSend); // API uses FormData for insert, check implementation!
//                alert('Category created successfully!');
//            }
//            setIsModalOpen(false);
//            fetchCategories(); // Re-fetch the list
//        } catch (err) {
//            setError(err.message || `Failed to ${currentCategory.id ? 'update' : 'create'} category.`);
//        } finally {
//            setIsSubmitting(false);
//        }
//    };

//    const handleDelete = async (id, name) => {
//        if (window.confirm(`Are you sure you want to delete the category: "${name}"? This action cannot be undone.`)) {
//            try {
//                await deleteCategory(id);
//                alert('Category deleted successfully.');
//                fetchCategories();
//            } catch (err) {
//                setError(err.message || 'Failed to delete category. Ensure no articles are linked.');
//            }
//        }
//    };

//    return (
//        <div className="max-w-6xl mx-auto space-y-8">
//            <header className="flex justify-between items-center p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-xl">
//                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
//                    Category Management
//                </h1>
//                <button
//                    onClick={openCreateModal}
//                    className="px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors shadow-lg"
//                >
//                    + Add New Category
//                </button>
//            </header>

//            {error && <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6">{error}</div>}

//            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                {categories.map((cat) => (
//                    <div key={cat.ID} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
//                        <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{cat.CategoryName}</h3>
//                        <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm line-clamp-3">{cat.Description || 'No description provided.'}</p>
//                        <div className="mt-4 flex space-x-3 border-t pt-4 border-gray-100 dark:border-gray-700">
//                            <button
//                                onClick={() => openEditModal(cat)}
//                                className="text-sm font-medium text-blue-600 hover:text-blue-800"
//                            >
//                                Edit
//                            </button>
//                            <button
//                                onClick={() => handleDelete(cat.id, cat.categoryName)}
//                                className="text-sm font-medium text-red-600 hover:text-red-800"
//                            >
//                                Delete
//                            </button>
//                        </div>
//                    </div>
//                ))}
//            </div>

//            {/* Category Modal */}
//            <Modal
//                isOpen={isModalOpen}
//                onClose={() => setIsModalOpen(false)}
//                title={currentCategory.id ? 'Edit Category' : 'Create New Category'}
//            >
//                <form onSubmit={handleSubmit} className="space-y-4">
//                    <div>
//                        <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category Name</label>
//                        <input
//                            type="text"
//                            name="categoryName"
//                            id="categoryName"
//                            value={currentCategory.categoryName}
//                            onChange={handleFormChange}
//                            required
//                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                        />
//                    </div>
//                    <div>
//                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
//                        <textarea
//                            name="description"
//                            id="description"
//                            value={currentCategory.description}
//                            onChange={handleFormChange}
//                            rows="4"
//                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                        />
//                    </div>

//                    <button
//                        type="submit"
//                        disabled={isSubmitting}
//                        className="w-full py-3 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 disabled:opacity-50 transition-colors"
//                    >
//                        {isSubmitting ? 'Saving...' : (currentCategory.id ? 'Update Category' : 'Create Category')}
//                    </button>
//                </form>
//            </Modal>

//        </div>
//    );
//};

//export default CategoryManagementPage;


import React, { useState, useEffect, useCallback } from 'react';
import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from '../api/categoryService';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';

const CategoryManagementPage = () => {
    const { isAdmin } = useAuth();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({
        id: null,
        categoryName: '',
        description: ''
    });

    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            const response = await getAllCategories();

            // 🔹 التصحيح: الوصول إلى البيانات بشكل صحيح
            if (response && response.Data) {
                setCategories(response.Data);
            } else if (Array.isArray(response)) {
                setCategories(response);
            } else {
                setCategories([]);
            }
        } catch (err) {
            setError('Failed to load categories.');
            console.error('Error fetching categories:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    // 🔹 التصحيح: تحقق من أن isAdmin موجود
    if (!isAdmin) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-center p-10 text-red-500 text-2xl">
                    Access Denied: Admin privileges required.
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-center p-10 text-xl text-gray-600">
                    Loading Categories...
                </div>
            </div>
        );
    }

    const openCreateModal = () => {
        setCurrentCategory({
            id: null,
            categoryName: '',
            description: ''
        });
        setIsModalOpen(true);
        setError('');
    };

    const openEditModal = (category) => {
        // 🔹 التصحيح: استخدام الأسماء الصحيحة من الـ API
        setCurrentCategory({
            id: category.ID,
            categoryName: category.CategoryName,
            description: category.Description || ''
        });
        setIsModalOpen(true);
        setError('');
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setCurrentCategory(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!currentCategory.categoryName.trim()) {
            setError('Category name is required');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            const categoryData = {
                CategoryName: currentCategory.categoryName.trim(),
                Description: currentCategory.description.trim()
            };

            if (currentCategory.id) {
                // Update existing category
                await updateCategory(currentCategory.id, categoryData);
                alert('Category updated successfully!');
            } else {
                // Create new category
                await createCategory(categoryData);
                alert('Category created successfully!');
            }

            setIsModalOpen(false);
            fetchCategories(); // Refresh the list
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || `Failed to ${currentCategory.id ? 'update' : 'create'} category.`;
            setError(errorMessage);
            console.error('Error saving category:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Are you sure you want to delete the category: "${name}"? This action cannot be undone.`)) {
            return;
        }

        try {
            await deleteCategory(id);
            alert('Category deleted successfully.');
            fetchCategories(); // Refresh the list
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || 'Failed to delete category. Ensure no articles are linked to this category.';
            setError(errorMessage);
            console.error('Error deleting category:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Category Management
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Manage your article categories
                        </p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-lg flex items-center gap-2"
                    >
                        <span>+</span>
                        Add New Category
                    </button>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Categories Grid */}
                {categories.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                        <div className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                            📝
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            No Categories Found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Get started by creating your first category.
                        </p>
                        <button
                            onClick={openCreateModal}
                            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                        >
                            Create Category
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <div
                                key={category.ID}
                                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200"
                            >
                                <h3 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                                    {category.CategoryName}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                                    {category.Description || 'No description provided.'}
                                </p>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <button
                                        onClick={() => openEditModal(category)}
                                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm px-3 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(category.ID, category.CategoryName)}
                                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium text-sm px-3 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Category Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => !isSubmitting && setIsModalOpen(false)}
                    title={currentCategory.id ? 'Edit Category' : 'Create New Category'}
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="categoryName"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Category Name *
                            </label>
                            <input
                                type="text"
                                name="categoryName"
                                id="categoryName"
                                value={currentCategory.categoryName}
                                onChange={handleFormChange}
                                required
                                disabled={isSubmitting}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
                                placeholder="Enter category name"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="description"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Description
                            </label>
                            <textarea
                                name="description"
                                id="description"
                                value={currentCategory.description}
                                onChange={handleFormChange}
                                rows="4"
                                disabled={isSubmitting}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50 resize-none"
                                placeholder="Enter category description (optional)"
                            />
                        </div>

                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                disabled={isSubmitting}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </span>
                                ) : (
                                    currentCategory.id ? 'Update Category' : 'Create Category'
                                )}
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </div>
    );
};

export default CategoryManagementPage;