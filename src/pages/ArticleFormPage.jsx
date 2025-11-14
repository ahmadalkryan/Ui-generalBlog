import React, { useState, useEffect } from 'react';
/* eslint-disable no-unused-vars */
import { useParams, useNavigate } from 'react-router-dom';
import { createArticle, getArticleById, updateArticle } from '../api/articleService';
import { getAllCategories } from '../api/categoryService';
import Spinner from '../components/Spinner';

const ArticleFormPage = () => {
    const { id } = useParams(); // ·· Õﬁﬁ ≈–« ﬂ‰« ›Ì Ê÷⁄ «· ⁄œÌ·
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        categoryId: '',
        isPublished: true,
    });
    const [imageFile, setImageFile] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Ã·» ﬁ«∆„… «·√’‰«› ·„·¡ «·ﬁ«∆„… «·„‰”œ·…
        const fetchCategories = async () => {
            try {
                const res = await getAllCategories();
                 setCategories(res.Data);
            } catch (err) {
                setError('Failed to load categories.');
            }
        };

        fetchCategories();

        // ≈–« ﬂ‰« ›Ì Ê÷⁄ «· ⁄œÌ·° ﬁ„ »Ã·» »Ì«‰«  «·„ﬁ«·
        if (isEditMode) {
            setLoading(true);
            const fetchArticle = async () => {
                try {
                    const res = await getArticleById(id);
                    if (res.Result) {
                        const { title, content, categoryId, isPublished } = res.Data;
                        setFormData({ title, content, categoryId, isPublished });
                    }
                } catch (err) {
                    setError('Failed to fetch article data.');
                } finally {
                    setLoading(false);
                }
            };
            fetchArticle();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const articleData = { ...formData, image: imageFile };

        try {
            let response;
            if (isEditMode) {
                // „·«ÕŸ…:  √ﬂœ „‰ √‰ «·‹ Controller ›Ì «·Œ·›Ì… Ìﬁ»· [FromForm] ·· ⁄œÌ· „⁄ «·’Ê—
                response = await updateArticle({ ...articleData, id });
            } else {
                response = await createArticle(articleData);
            }

            if (response) {
                // «· ÊÃÌÂ ≈·Ï ’›Õ… «·„ﬁ«· »⁄œ «·≈‰‘«¡/«· ⁄œÌ·
                navigate(`/articles/${response.Data.ID}`);
            } else {
                throw new Error(response.Message || 'An error occurred.');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="flex justify-center"><Spinner /></div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-6 text-center">{isEditMode ? 'Edit Article' : 'Create New Article'}</h1>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                    <textarea name="content" id="content" value={formData.content} onChange={handleChange} required rows="10"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                </div>
                <div>
                    <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">Category</label>
                    <select name="categoryId" id="categoryId" value={formData.categoryId} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="">Select a category</option>
                        {categories.map(cat => (
                            <option key={cat.ID} value={cat.ID}>{cat.CategoryName}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="image" className="block text-sm font-medium text-gray-700">Featured Image</label>
                    <input type="file" name="image" id="image" onChange={handleFileChange} accept="image/*"
                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                </div>
                <div className="flex items-center">
                    <input type="checkbox" name="isPublished" id="isPublished" checked={formData.isPublished} onChange={handleChange}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                    <label htmlFor="isPublished" className="ml-2 block text-sm text-gray-900">Publish this article</label>
                </div>
                <div>
                    <button type="submit" disabled={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
                        {loading ? <Spinner /> : (isEditMode ? 'Update Article' : 'Create Article')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ArticleFormPage;