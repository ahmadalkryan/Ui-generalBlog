//// src/pages/CreateArticlePage.js
//import React from 'react';
//import ArticleForm from '../components/ArticleForm';
//import { createArticle } from '../api/articleService';

//const CreateArticlePage = () => {

//    const handleCreate = async (articleData) => {
//        return await createArticle(articleData);
//    };

//    return (
//        <ArticleForm onSubmit={handleCreate} />
//    );
//};

//export default CreateArticlePage;

// src/pages/CreateArticlePage.js
import React from 'react';
import ArticleForm from '../components/ArticleForm';
import { createArticle } from '../api/articleService';

const CreateArticlePage = () => {
    return <ArticleForm onSubmit={createArticle} />;
};

export default CreateArticlePage;