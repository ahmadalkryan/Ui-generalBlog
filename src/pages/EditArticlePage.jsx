

   
//// src/pages/EditArticlePage.js
//import React, { useState, useEffect } from 'react';
//import { useParams } from 'react-router-dom';
//import ArticleForm from '../components/ArticleForm';
//import { getArticleById, updateArticle } from '../api/articleService';

//const EditArticlePage = () => {
//    const { id } = useParams();
//    const [initialData, setInitialData] = useState(null);
//    const [loading, setLoading] = useState(true);
//    const [error, setError] = useState('');

//    useEffect(() => {
//        getArticleById(id)
//            .then(res => {
//                if (res.success) {
//                    setInitialData(res.data);
//                } else {
//                    setError('Failed to load article data.');
//                }
//            })
//            .catch(() => setError('Article not found.'))
//            .finally(() => setLoading(false));
//    }, [id]);

//    const handleUpdate = async (updateData) => {
//        return await updateArticle(id, updateData);
//    };

//    if (loading) return <p>Loading article for editing...</p>;
//    if (error) return <p className="text-red-500">{error}</p>;

//    return (
//        <ArticleForm
//            onSubmit={handleUpdate}
//            initialData={initialData}
//            isEditing={true}
//        />
//    );
//};

//export default EditArticlePage;


// src/pages/EditArticlePage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';
import { getArticleById, updateArticle } from '../api/articleService';

const EditArticlePage = () => {
    const { id } = useParams();
    const [initialData, setInitialData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getArticleById(id)
            .then(res => res.success ? setInitialData(res.data) : setError('Failed to load article.'))
            .catch(() => setError('Article not found.'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p className="text-center py-10">Loading article data...</p>;
    if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

    return <ArticleForm onSubmit={updateArticle} initialData={initialData} isEditing={true} />;
};

export default EditArticlePage;