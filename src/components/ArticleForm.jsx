//// src/components/ArticleForm.js
//import React, { useState, useEffect } from 'react';
//import { useNavigate } from 'react-router-dom';
//import { getAllCategories } from '../api/categoryService';
//import ReactQuill from 'react-quill';
//import 'react-quill/dist/quill.snow.css';

//const ArticleForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
//    const [title, setTitle] = useState('');
//    const [content, setContent] = useState('');
//    const [categoryId, setCategoryId] = useState('');
//    const [image, setImage] = useState(null);
//    const [imagePreview, setImagePreview] = useState('');

//    const [categories, setCategories] = useState([]);
//    const [loading, setLoading] = useState(false);
//    const [error, setError] = useState('');

//    const navigate = useNavigate();

//    useEffect(() => {
//        if (isEditing && initialData) {
//            setTitle(initialData.title || '');
//            setContent(initialData.content || '');
//            setCategoryId(initialData.categoryId || '');
//            setImagePreview(initialData.imageUrl || '');
//        }

//        getAllCategories()
//            .then(res => {
//                if (res.success) setCategories(res.data);
//            })
//            .catch(() => setError('Failed to load categories.'));

//    }, [isEditing, initialData]);

//    const handleImageChange = (e) => {
//        const file = e.target.files[0];
//        if (file) {
//            setImage(file);
//            setImagePreview(URL.createObjectURL(file));
//        }
//    };

//    const handleSubmit = async (e) => {
//        e.preventDefault();
//        setLoading(true);
//        setError('');

//        const articleData = {
//            title,
//            content,
//            categoryId,
//            image,
//            // ›Ì Õ«·… «· ⁄œÌ·° ‰Õ «Ã ··Õ«·… «·Õ«·Ì… ··‰‘—
//            isPublished: initialData?.isPublished ?? true,
//        };

//        try {
//            const result = await onSubmit(articleData);
//            navigate(`/article/${result.data.ID}`);
//        } catch (err) {
//            setError(err.message || 'An error occurred.');
//        } finally {
//            setLoading(false);
//        }
//    };

//    return (
//        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
//            <h1 className="text-3xl font-bold mb-6 text-center">{isEditing ? 'Edit Article' : 'Create New Article'}</h1>
//            <form onSubmit={handleSubmit} className="space-y-6">
//                {error && <p className="text-red-500 bg-red-100 p-3 rounded">{error}</p>}

//                <div>
//                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
//                    <input
//                        type="text"
//                        id="title"
//                        value={title}
//                        onChange={e => setTitle(e.target.value)}
//                        required
//                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                    />
//                </div>

//                <div>
//                    <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
//                    <select
//                        id="category"
//                        value={categoryId}
//                        onChange={e => setCategoryId(e.target.value)}
//                        required
//                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                    >
//                        <option value="">Select a category</option>
//                        {categories.map(cat => (
//                            <option key={cat.ID} value={cat.ID}>{cat.CategoryName}</option>
//                        ))}
//                    </select>
//                </div>

//                <div>
//                    <label className="block text-sm font-medium text-gray-700">Cover Image</label>
//                    <div className="mt-1 flex items-center space-x-4">
//                        {imagePreview && <img src={imagePreview} alt="Preview" className="w-32 h-20 object-cover rounded" />}
//                        <input
//                            type="file"
//                            onChange={handleImageChange}
//                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
//                        />
//                    </div>
//                </div>

//                <div>
//                    <label className="block text-sm font-medium text-gray-700">Content</label>
//                    <ReactQuill theme="snow" value={content} onChange={setContent} className="bg-white mt-1" />
//                </div>

//                <div className="flex justify-end space-x-4">
//                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
//                        Cancel
//                    </button>
//                    <button
//                        type="submit"
//                        disabled={loading}
//                        className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
//                    >
//                        {loading ? 'Saving...' : (isEditing ? 'Update Article' : 'Publish Article')}
//                    </button>
//                </div>
//            </form>
//        </div>
//    );
//};

//export default ArticleForm;



// src/components/ArticleForm.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCategories } from '../api/categoryService';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const quillModules = {
    toolbar: [
        [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
        [{ size: [] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
        ['link', 'image', 'video'],
        ['clean']
    ],
};

const ArticleForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
    const [formData, setFormData] = useState({ title: '', categoryId: '', isPublished: true });
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (isEditing && initialData) {
            setFormData({
                title: initialData.title || '',
                categoryId: initialData.categoryId || '',
                isPublished: initialData.isPublished ?? true
            });
            setContent(initialData.content || '');
            setImagePreview(initialData.imageUrl || '');
        }
        getAllCategories().then(res => res.success && setCategories(res.data));
    }, [isEditing, initialData]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const data = new FormData();
        data.append('title', formData.title);
        data.append('content', content);
        data.append('categoryId', formData.categoryId);
        if (image) data.append('image', image);

        if (isEditing) {
            data.append('id', initialData.id);
            data.append('isPublished', formData.isPublished);
        }

        try {
            const result = await onSubmit(data);
            navigate(`/article/${result.data.id}`);
        } catch (err) {
            setError(err.message || 'An error occurred while saving the article.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
            <h1 className="text-4xl font-bold mb-8 text-center">{isEditing ? 'Edit Article' : 'Create New Article'}</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg">{error}</p>}

                <div>
                    <label htmlFor="title" className="block text-lg font-medium text-gray-700">Title</label>
                    <input type="text" id="title" name="title" value={formData.title} onChange={handleInputChange} required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div>
                    <label htmlFor="category" className="block text-lg font-medium text-gray-700">Category</label>
                    <select id="category" name="categoryId" value={formData.categoryId} onChange={handleInputChange} required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="" disabled>Select a category</option>
                        {categories.map(cat => <option key={cat.ID} value={cat.ID}>{cat.CategoryName}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-lg font-medium text-gray-700">Cover Image</label>
                    <div className="mt-2 flex items-center space-x-4 p-4 border-2 border-dashed rounded-lg">
                        {imagePreview && <img src={imagePreview} alt="Preview" className="w-40 h-24 object-cover rounded" />}
                        <input type="file" onChange={handleImageChange} accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                    </div>
                </div>

                <div>
                    <label className="block text-lg font-medium text-gray-700">Content</label>
                    <ReactQuill theme="snow" value={content} onChange={setContent} modules={quillModules} className="bg-white mt-1 h-64 mb-12" />
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                    <button type="submit" disabled={loading} className="px-8 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">{loading ? 'Saving...' : (isEditing ? 'Update' : 'Publish')}</button>
                </div>
            </form>
        </div>
    );
};

export default ArticleForm;