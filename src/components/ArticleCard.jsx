import { useState } from 'react';
import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article }) => {
    const [imageUrl, setImageUrl] = useState('../../ai.jpg');
    const [imgError, setImgError] = useState(false);
    const API_BASE_URL =  "https://localhost:7148/Images/Articles";
    // ÏÇáÉ áÞØÚ ÇáãÍÊæì æÚÑÖ ÌÒÁ ãäå ÝÞØ

   
    const truncateContent = (content, length = 100) => {
        if (!content) return '';
        return content.length > length ? content.substring(0, length) + '...' : content;
    };
    useEffect(() => {
       
            setImageUrl(`https://localhost:7148/Images/Articles/${article.ImageUrl}`);
       
    }, [article?.ImageUrl, imgError]);
    


    const handleImageError = (e) => {
        console.error('Failed to load image:', article?.ImageUrl);
        setImgError(true);
        e.target.src = '../../ai.jpg';
    };



    return (
        <Link to={`/articles/${article.ID}`} className="block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">


            <img
                className="w-full h-48 object-cover"
                src={imageUrl}
                alt={article.Title || 'Article image'}
                onError={handleImageError}
            />

           
            
            <div className="p-6">
                <span className="text-sm font-semibold text-indigo-600">{article.CategoryName}</span>
                <h3 className="mt-2 text-xl font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{article.Title}</h3>
                <p className="mt-3 text-gray-600 text-sm">
                    {truncateContent(article.Content)}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span>By {article.AuthorName}</span>
                    <span>{new Date(article.CreatedAt).toLocaleDateString()}</span>
                </div>
            </div>
        </Link>
    );
};

export default ArticleCard;