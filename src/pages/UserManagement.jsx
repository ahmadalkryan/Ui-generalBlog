// components/UserManagement.jsx
import { useState, useEffect } from 'react';
import { getAllUers, updateUserRole } from '../api/authService';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [editingUser, setEditingUser] = useState(null);
    const [newRole, setNewRole] = useState('');

    // جلب جميع المستخدمين
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await getAllUers();

            if (response) {
                setUsers(response.Data || []);
            } else {
                setError(response || 'Failed to load users');
            }
        } catch (err) {
            console.error('Error fetching users:', err);
            setError('Failed to load users. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // تحديث دور المستخدم
    const handleUpdateRole = async (userId, currentRole) => {
        try {
            setError('');
            setSuccessMessage('');

            const response = await updateUserRole(userId, currentRole);

            if (response) {
                setSuccessMessage(`User role updated successfully to ${currentRole}`);
                fetchUsers(); // إعادة تحميل البيانات
                setEditingUser(null);
            } else {
                setError(response || 'Failed to update role');
            }
        } catch (err) {
            console.error('Error updating role:', err);
            setError('Failed to update user role. Please try again.');
        }
    };

    // بدء عملية التعديل
    const startEdit = (user) => {
        setEditingUser(user.Id);
        setNewRole(user.Role);
    };

    // إلغاء التعديل
    const cancelEdit = () => {
        setEditingUser(null);
        setNewRole('');
    };

    // حفظ التعديل
    const saveEdit = (userId) => {
        if (newRole.trim()) {
            handleUpdateRole(userId, newRole);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // إحصائيات المستخدمين
    const userStats = {
        total: users.length,
        admin: users.filter(user => user.Role === 'Admin').length,
        writer: users.filter(user => user.Role === 'Writer').length,
        user: users.filter(user => user.Role === 'User').length
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl">Loading users...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            {/* العنوان والإحصائيات */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">User Management</h1>

                {/* إحصائيات سريعة */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500">
                        <div className="text-2xl font-bold text-blue-600">{userStats.total}</div>
                        <div className="text-gray-600">Total Users</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-green-500">
                        <div className="text-2xl font-bold text-green-600">{userStats.admin}</div>
                        <div className="text-gray-600">Admins</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
                        <div className="text-2xl font-bold text-yellow-600">{userStats.writer}</div>
                        <div className="text-gray-600">Writers</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-gray-500">
                        <div className="text-2xl font-bold text-gray-600">{userStats.user}</div>
                        <div className="text-gray-600">Users</div>
                    </div>
                </div>
            </div>

            {/* رسائل التنبيه */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    <div className="flex justify-between items-center">
                        <span>{error}</span>
                        <button onClick={() => setError('')} className="text-red-500 hover:text-red-700">
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {successMessage && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    <div className="flex justify-between items-center">
                        <span>{successMessage}</span>
                        <button onClick={() => setSuccessMessage('')} className="text-green-500 hover:text-green-700">
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* جدول المستخدمين */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Role
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                                        No users found
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.Id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white font-semibold">
                                                        {user.UserName?.charAt(0).toUpperCase() || 'U'}
                                                    </span>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {user.UserName || 'N/A'}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        ID: {user.Id}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{user.Email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {editingUser === user.Id ? (
                                                <select
                                                    value={newRole}
                                                    onChange={(e) => setNewRole(e.target.value)}
                                                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                                                >
                                                    <option value="Admin">Admin</option>
                                                    <option value="Author">Writer</option>
                                                    <option value="User">User</option>
                                                </select>
                                            ) : (
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${user.Role === 'Admin'
                                                        ? 'bg-red-100 text-red-800'
                                                        : user.Role === 'Writer'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : 'bg-green-100 text-green-800'
                                                    }`}>
                                                    {user.Role}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            {editingUser === user.Id ? (
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => saveEdit(user.Id)}
                                                        className="text-green-600 hover:text-green-900 bg-green-100 hover:bg-green-200 px-3 py-1 rounded"
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        onClick={cancelEdit}
                                                        className="text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => startEdit(user)}
                                                    className="text-blue-600 hover:text-blue-900 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded"
                                                >
                                                    Edit Role
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* معلومات إضافية */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Role Permissions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                        <span className="font-semibold text-red-600">Admin:</span>
                        <ul className="list-disc list-inside text-gray-600 ml-2">
                            <li>Full system access</li>
                            <li>User management</li>
                            <li>Content moderation</li>
                        </ul>
                    </div>
                    <div>
                        <span className="font-semibold text-yellow-600">Author:</span>
                        <ul className="list-disc list-inside text-gray-600 ml-2">
                            <li>Create and edit articles</li>
                            <li>Manage own content</li>
                            <li>Limited system access</li>
                        </ul>
                    </div>
                    <div>
                        <span className="font-semibold text-green-600">User:</span>
                        <ul className="list-disc list-inside text-gray-600 ml-2">
                            <li>Read articles</li>
                            <li>Comment on posts</li>
                            <li>Basic interactions</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;