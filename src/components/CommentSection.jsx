// src/components/CommentSection.jsx

/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useCallback } from 'react';
import { createComment, deleteComment, getAllComments } from '../api/commentService';
import { useAuth } from '../context/AuthContext';

const CommentSection = ({ articleId }) => {
    const { isAuthenticated, user, isAdmin } = useAuth();
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isPosting, setIsPosting] = useState(false);

    // Fetch comments - Assuming getAllComments fetches all, then we filter in UI,
    // A better approach would be an API endpoint like `/Comment/GetCommentsByArticleID?articleID=...`
    const fetchComments = useCallback(async () => {
        try {
            const allComments = await getAllComments();
            // Filter comments relevant to the current article (critical step)
            const filteredComments = allComments.filter(c => String(c.articleID) === articleId);
            setComments(filteredComments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))); // Sort by latest
        } catch (err) {
            setError('Failed to load comments.');
        } finally {
            setLoading(false);
        }
    }, [articleId]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setIsPosting(true);
        setError('');
        try {
            const data = await createComment({
                content: newComment,
                articleID: parseInt(articleId)
            });

            // Assuming the backend returns the new comment object
            // To properly mock the display data (until a user service is added):
            const postedComment = {
                ...data,
                // These are placeholder for actual user data which your backend should provide 
                // and you should adjust if your API returns them:
                id: data.id,
                content: newComment,
                username: user.name || 'Current User',
                createdAt: new Date().toISOString()
            };

            setComments(prev => [postedComment, ...prev]);
            setNewComment('');
        } catch (err) {
            setError(err.message || 'Failed to post comment. Please try again.');
        } finally {
            setIsPosting(false);
        }
    };

    const handleDeleteComment = async (commentId, authorId) => {
        // Permission check: User can delete their own, Admin can delete any
        const isOwner = authorId === user.id;

        if (!isAdmin && !isOwner) {
            alert('You are not authorized to delete this comment.');
            return;
        }

        if (window.confirm("Are you sure you want to delete this comment?")) {
            try {
                await deleteComment(commentId);
                setComments(prev => prev.filter(c => c.id !== commentId));
            } catch (err) {
                setError(err.message || 'Failed to delete comment.');
            }
        }
    };

    // Helper to format date/time
    const timeAgo = (dateString) => {
        if (!dateString) return 'Just now';
        const now = new Date();
        const past = new Date(dateString);
        const diffInSeconds = Math.floor((now - past) / 1000);

        if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
        return past.toLocaleDateString();
    };

    return (
        <section className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-2xl space-y-8">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white border-b pb-4 border-gray-100 dark:border-gray-700">
                Comments ({comments.length})
            </h2>

            {/* New Comment Form */}
            {isAuthenticated ? (
                <form onSubmit={handlePostComment} className="space-y-4 p-4 border border-indigo-100 dark:border-indigo-900/50 rounded-xl bg-indigo-50 dark:bg-gray-700/50">
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write your comment here..."
                        rows="4"
                        required
                        className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={isPosting}
                        className="px-6 py-2 bg-indigo-500 text-white font-medium rounded-full hover:bg-indigo-600 disabled:opacity-50 transition-colors"
                    >
                        {isPosting ? 'Posting...' : 'Post Comment'}
                    </button>
                    {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                </form>
            ) : (
                <div className="text-center p-6 bg-yellow-50 dark:bg-gray-700 rounded-xl border border-yellow-100 dark:border-gray-600">
                    <p className="text-gray-700 dark:text-gray-300">
                        <Link to="/login" className="font-semibold text-indigo-500 hover:text-indigo-600">
                            Sign in
                        </Link> to join the discussion and post a comment.
                    </p>
                </div>
            )}

            {/* Comments List */}
            <div className="space-y-6">
                {comments.length === 0 && !loading && (
                    <p className="text-gray-500 dark:text-gray-400 p-4 text-center">No comments yet. Be the first!</p>
                )}

                {comments.map(comment => (
                    <div key={comment.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center space-x-3">
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {comment.username || 'Anonymous'}
                                </span>
                                {(comment.userId === user?.id) && (
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-600">You</span>
                                )}
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                {timeAgo(comment.createdAt)}
                            </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>

                        {/* Delete Button */}
                        {(isAdmin || comment.userId === user?.id) && (
                            <button
                                onClick={() => handleDeleteComment(comment.id, comment.userId)}
                                className="mt-3 text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CommentSection;