
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getArticleById } from '../api/articleService';
import { getAllComments, createComment } from '../api/commentService';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const ArticleDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuth();

    const [article, setArticle] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Ã·» »Ì«‰«  «·„ﬁ«·
                const articleRes = await getArticleById(id);
                if (articleRes) {
                    setArticle(articleRes.Data);
                } else {
                    throw new Error('Could not fetch the article.');
                }

                // Ã·» ﬂ· «· ⁄·Ìﬁ«  À„  ’›Ì Â« («·√›÷· ÂÊ ÊÃÊœ API „Œ’’)
                const commentsRes = await getAllComments();
                if (commentsRes) {
                    const articleComments = commentsRes.Data.filter(c => c.articleID === parseInt(id));
                    setComments(articleComments);
                }
            } catch (err) {
                setError(err.message || 'Failed to load data.');
                // ≈–« ·„ Ì „ «·⁄ÀÊ— ⁄·Ï «·„ﬁ«·° Ì„ﬂ‰ ≈⁄«œ… «· ÊÃÌÂ
                // navigate('/404');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, navigate]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const commentDto = { content: newComment, articleID: parseInt(id) };
            const response = await createComment(commentDto);

            if (response) {
                // ≈÷«›… «· ⁄·Ìﬁ «·ÃœÌœ ≈·Ï «·ﬁ«∆„… ›Ê—« · Ã—»… „” Œœ„ √›÷·
                const createdComment = response.Data;
                // ≈÷«›… «”„ «·„” Œœ„ ÌœÊÌ« ·√‰Â ﬁœ ·« Ì⁄Êœ „‰ «·‹ API „»«‘—…
                createdComment.UserName = user.name;
                setComments(prev => [createdComment, ...prev]);
                setNewComment('');
            }
        } catch (error) {
            console.error("Failed to post comment:", error);
            alert("Could not post your comment. Please try again.");
        }
    };


    if (loading) return <div className="flex justify-center items-center h-screen"><Spinner /></div>;
    if (error) return <div className="text-center text-red-500 text-2xl mt-10">{error}</div>;
    if (!article) return <div className="text-center text-gray-500 text-2xl mt-10">Article not found.</div>;

    return (
        <div className="bg-white p-4 sm:p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
            {/* Article Content */}
            <img
                src={`https://localhost:7148/${article.ImageUrl}`}
                alt={article.Title}
                onError={(e) => {
                    e.target.src = '../../public/ai.jpg'; // ’Ê—… «› —«÷Ì… „‰ «·‹ public folder
                }}
                className="w-full h-64 md:h-96 object-cover rounded-lg mb-6"
            />
           
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>By <span className="font-semibold text-indigo-600">{article.AuthorName}</span> in <span className="font-semibold text-pink-600">{article.CategoryName}</span></span>
                <span>{new Date(article.CreatedAt).toLocaleDateString()}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">{article.Title}</h1>
            <div className="prose lg:prose-xl max-w-none text-gray-700">
                {/* «” Œœ«„ dangerouslySetInnerHTML ≈–« ﬂ«‰ «·„Õ ÊÏ HTML° √Ê »»”«ÿ… ⁄—÷Â ﬂ‰’ */}
                <p>{article.Content}</p>
            </div>

            {/* Comments Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Comments ({comments.length})</h2>

                {/* New Comment Form */}
                {isAuthenticated ? (
                    <form onSubmit={handleCommentSubmit} className="mb-8">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Write your comment..."
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                            rows="4"
                        ></textarea>
                        <button type="submit" className="mt-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
                            Post Comment
                        </button>
                    </form>
                ) : (
                    <p className="text-center p-4 bg-gray-100 rounded-lg">
                        You must be <a href="/login" className="text-indigo-600 font-semibold">logged in</a> to post a comment.
                    </p>
                )}

                {/* Comments List */}
                <div className="space-y-6">
                    {comments.length > 0 ? (
                        comments.map(comment => (
                            <div key={comment.ID} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <p className="text-gray-700">{comment.Content}</p>
                                <div className="text-xs text-gray-500 mt-2 flex justify-between">
                                    <span>By <span className="font-semibold">{comment.UerName}</span></span>
                                    <span>{new Date(comment.CreatedAt).toLocaleString()}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No comments yet. Be the first to comment!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArticleDetailPage;