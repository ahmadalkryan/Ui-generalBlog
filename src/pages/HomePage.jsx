////// src/pages/HomePage.js
/////* eslint-disable no-unused-vars */


////export default HomePage;
//import React, { useEffect, useState } from 'react';
//import { getAllArticles } from '../api/articleService';
//import ArticleCard from '../components/ArticleCard'; // سنقوم بإنشائه
//import Spinner from '../components/Spinner'; // سنقوم بإنشائه

//const HomePage = () => {
//    const [articles, setArticles] = useState([]);
//    const [loading, setLoading] = useState(true);
//    const [error, setError] = useState('');

//    useEffect(() => {
//        const fetchArticles = async () => {
//            try {
//                const response = await getAllArticles();
//                setArticles(response.Data);
//                //if (response !=null) {
//                //    setArticles(response.result);
//                //} else {
//                //    setError('Failed to load articles.');
//                //}
//            } catch (err) {
//                setError(err.message || 'An error occurred.');
//            } finally {
//                setLoading(false);
//            }
//        };
//        fetchArticles();
//    }, []);

//    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
//    if (error) return <div className="text-center text-red-500 text-xl">{error}</div>;

//    return (
//        <div className="container mx-auto p-4">
//            <h1 className="text-4xl font-bold text-center mb-8">Latest Articles</h1>
//            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                {articles.length > 0 ? (
//                    articles.map(article => (
//                        <ArticleCard key={article.ID} article={article} />
//                    ))
//                ) : (
//                    <p className="col-span-full text-center text-gray-500">No articles found.</p>
//                )}
//            </div>
//        </div>
//    );
//};

//export default HomePage;







//import React, { useEffect, useState } from 'react';
//import { getAllArticles, geArticlesByCategory } from '../api/articleService';
//import { getAllCategories } from '../api/categoryService'; // افترض أن لديك هذه الدالة
//import ArticleCard from '../components/ArticleCard';
//import Spinner from '../components/Spinner';

//const HomePage = () => {
//    const [articles, setArticles] = useState([]);
//    const [filteredArticles, setFilteredArticles] = useState([]);
//    const [categories, setCategories] = useState([]);
//    const [selectedCategory, setSelectedCategory] = useState('');
//    const [loading, setLoading] = useState(true);
//    const [error, setError] = useState('');

//    useEffect(() => {
//        const fetchData = async () => {
//            try {
//                setLoading(true);

//                // جلب جميع المقالات
//                const articlesResponse = await getAllArticles();
//                setArticles(articlesResponse.Data || []);
//                setFilteredArticles(articlesResponse.Data || []);

//                // جلب جميع التصنيفات
//                const categoriesResponse = await getAllCategories();
//                if (categoriesResponse) {
//                    setCategories(categoriesResponse.Data || []);
//                }

//            } catch (err) {
//                setError(err.message || 'An error occurred.');
//            } finally {
//                setLoading(false);
//            }
//        };
//        fetchData();
//    }, []);

//    // دالة للتعامل مع تغيير التصنيف
//    const handleCategoryChange = async (categoryId) => {
//        setSelectedCategory(categoryId);

//        if (!categoryId) {
//            // إذا لم يتم اختيار تصنيف، عرض جميع المقالات
//            setFilteredArticles(articles);
//            return;
//        }

//        try {
//            setLoading(true);
//            // جلب المقالات حسب التصنيف المحدد
//            const categoryResponse = await geArticlesByCategory(categoryId);
//            setFilteredArticles(categoryResponse.Data);
//            //if ( categoryResponse) {
//            //    setFilteredArticles(categoryResponse.data);
//            //} else {
//            //    setFilteredArticles([]);
//            //}
//        } catch (err) {
//            console.error('Error filtering articles:', err);
//            setError('Error filtering articles. Please try again.');
//            setFilteredArticles([]);
//        } finally {
//            setLoading(false);
//        }
//    };

//    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
//    if (error) return <div className="text-center text-red-500 text-xl">{error}</div>;

//    return (
//        <div className="container mx-auto p-4">
//            <h1 className="text-4xl font-bold text-center mb-8">Latest Articles</h1>

//            {/* فلترة التصنيفات */}
//            <div className="mb-8">
//                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//                    <div className="w-full md:w-auto">
//                        <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
//                            Filter by Category:
//                        </label>
//                        <select
//                            id="category-filter"
//                            value={selectedCategory}
//                            onChange={(e) => handleCategoryChange(e.target.value)}
//                            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                        >
//                            <option value="">All Categories</option>
//                            {categories.map(category => (
//                                <option key={category.ID} value={category.ID}>
//                                    {category.CategoryName}
//                                </option>
//                            ))}
//                        </select>
//                    </div>

//                    {/* عرض عدد المقالات */}
//                    <div className="text-gray-600">
//                        Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
//                        {selectedCategory && ` in ${categories.find(cat => cat.ID == selectedCategory)?.CategoryName}`}
//                    </div>
//                </div>
//            </div>

//            {/* عرض المقالات */}
//            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                {filteredArticles.length > 0 ? (
//                    filteredArticles.map(article => (
//                        <ArticleCard key={article.ID} article={article} />
//                    ))
//                ) : (
//                    <div className="col-span-full text-center text-gray-500 py-12">
//                        <p className="text-xl mb-4">No articles found.</p>
//                        {selectedCategory && (
//                            <button
//                                onClick={() => handleCategoryChange('')}
//                                className="text-indigo-600 hover:text-indigo-800 underline"
//                            >
//                                Show all articles
//                            </button>
//                        )}
//                    </div>
//                )}
//            </div>
//        </div>
//    );
//};

//export default HomePage;




import React, { useEffect, useState } from 'react';
import { getAllArticles, geArticlesByCategory, searched } from '../api/articleService';
import { getAllCategories } from '../api/categoryService';
//import { searched } from '../api/articleService'; // استيراد دالة البحث
import ArticleCard from '../components/ArticleCard';
import Spinner from '../components/Spinner';

const HomePage = () => {
    const [articles, setArticles] = useState([]);
    const [filteredArticles, setFilteredArticles] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [searchLoading, setSearchLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // جلب جميع المقالات
                const articlesResponse = await getAllArticles();
                setArticles(articlesResponse.Data || []);
                setFilteredArticles(articlesResponse.Data || []);

                // جلب جميع التصنيفات
                const categoriesResponse = await getAllCategories();
                if (categoriesResponse) {
                    setCategories(categoriesResponse.Data || []);
                }

            } catch (err) {
                setError(err.message || 'An error occurred.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // دالة للتعامل مع تغيير التصنيف
    const handleCategoryChange = async (categoryId) => {
        setSelectedCategory(categoryId);
        setSearchQuery(''); // مسح البحث عند تغيير التصنيف

        if (!categoryId) {
            // إذا لم يتم اختيار تصنيف، عرض جميع المقالات
            setFilteredArticles(articles);
            return;
        }

        try {
            setLoading(true);
            // جلب المقالات حسب التصنيف المحدد
            const categoryResponse = await geArticlesByCategory(categoryId);
            setFilteredArticles(categoryResponse.Data || []);
        } catch (err) {
            console.error('Error filtering articles:', err);
            setError('Error filtering articles. Please try again.');
            setFilteredArticles([]);
        } finally {
            setLoading(false);
        }
    };

    // دالة للتعامل مع البحث
    const handleSearch = async (query) => {
        setSearchQuery(query);
        setSelectedCategory(''); // مسح التصنيف المحدد عند البحث

        if (!query.trim()) {
            // إذا كان البحث فارغًا، عرض جميع المقالات
            setFilteredArticles(articles);
            return;
        }

        try {
            setSearchLoading(true);
            const searchResponse = await searched(query);
            if (searchResponse) {
                setFilteredArticles(searchResponse.Data || []);
            } else {
                setError('Search failed. Please try again.');
                setFilteredArticles([]);
            }
        } catch (err) {
            console.error('Error searching articles:', err);
            setError('Error searching articles. Please try again.');
            setFilteredArticles([]);
        } finally {
            setSearchLoading(false);
        }
    };

    // دالة لمسح البحث
    const clearSearch = () => {
        setSearchQuery('');
        setFilteredArticles(articles);
    };

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    if (error) return <div className="text-center text-red-500 text-xl">{error}</div>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold text-center mb-8">Latest Articles</h1>

            {/* شريط البحث */}
            <div className="mb-8">
                <div className="max-w-2xl mx-auto">
                    <div className="relative">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search articles by title or content..."
                            className="w-full px-4 py-3 pl-12 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                            🔍
                        </div>
                        {searchQuery && (
                            <button
                                onClick={clearSearch}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    {searchLoading && (
                        <div className="text-center mt-2">
                            <Spinner size="small" />
                            <span className="text-gray-500 ml-2">Searching...</span>
                        </div>
                    )}
                </div>
            </div>

            {/* فلترة التصنيفات */}
            <div className="mb-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="w-full md:w-auto">
                        <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
                            Filter by Category:
                        </label>
                        <select
                            id="category-filter"
                            value={selectedCategory}
                            onChange={(e) => handleCategoryChange(e.target.value)}
                            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="">All Categories</option>
                            {categories.map(category => (
                                <option key={category.ID} value={category.ID}>
                                    {category.CategoryName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* عرض عدد المقالات */}
                    <div className="text-gray-600">
                        Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
                        {selectedCategory && ` in ${categories.find(cat => cat.ID == selectedCategory)?.CategoryName}`}
                        {searchQuery && ` for "${searchQuery}"`}
                    </div>
                </div>
            </div>

            {/* عرض المقالات */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.length > 0 ? (
                    filteredArticles.map(article => (
                        <ArticleCard key={article.ID} article={article} />
                    ))
                ) : (
                    <div className="col-span-full text-center text-gray-500 py-12">
                        <p className="text-xl mb-4">
                            {searchQuery
                                ? `No articles found for "${searchQuery}"`
                                : 'No articles found.'
                            }
                        </p>
                        {(selectedCategory || searchQuery) && (
                            <button
                                onClick={() => {
                                    setSelectedCategory('');
                                    setSearchQuery('');
                                    setFilteredArticles(articles);
                                }}
                                className="text-indigo-600 hover:text-indigo-800 underline"
                            >
                                Show all articles
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;