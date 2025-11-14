


////import api from './apiConfig';

/////**
//// * جلب جميع التعليقات من السيرفر
//// * @returns {Promise<Array>} وعد يحوي مصفوفة التعليقات
//// */
////export const getAllComments = async () => {
////    try {
////        const response = await api.get('/Comment/GetAllComment');
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to fetch comments.');
////        }
////    } catch (error) {
////        console.error('Get All Comments API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * جلب تعليق واحد بواسطة المعرف
//// * @param {number} id معرف التعليق
//// * @returns {Promise<Object>} وعد يحوي بيانات التعليق
//// */
////export const getCommentById = async (id) => {
////    try {
////        const response = await api.get('/Comment/GetByIdComment', { params: { id } });
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || `Failed to fetch comment with id: ${id}.`);
////        }
////    } catch (error) {
////        console.error('Get Comment By ID API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * إنشاء تعليق جديد
//// * الخلفية تتوقع [FromForm] لذا يجب استخدام FormData
//// * @param {Object} commentData بيانات التعليق الجديد
//// * @param {string} commentData.content - محتوى التعليق
//// * @param {number} commentData.articleID - معرف المقال
//// * @returns {Promise<Object>} وعد يحوي التعليق المنشأ
//// */
////export const createComment = async (commentData) => {
////    const formData = new FormData();
////    formData.append('content', commentData.content);
////    formData.append('articleID', commentData.articleID.toString());

////    try {
////        const response = await api.post('/Comment/CreateComment', formData, {
////            headers: {
////                'Content-Type': 'multipart/form-data'
////            }
////        });
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to create comment.');
////        }
////    } catch (error) {
////        console.error('Create Comment API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * تحديث تعليق موجود
//// * @param {number} commentId معرف التعليق للتحديث
//// * @param {Object} updateData البيانات للتحديث
//// * @returns {Promise<Object>} وعد يحوي التعليق المحدث
//// */
////export const updateComment = async (commentId, updateData) => {
////    try {
////        const response = await api.put(`/Comment/UpdateComment/${commentId}`, updateData);
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to update comment.');
////        }
////    } catch (error) {
////        console.error('Update Comment API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * حذف تعليق بواسطة المعرف
//// * @param {number} id معرف التعليق للحذف
//// * @returns {Promise<boolean>} وعد يؤكد الحذف
//// */
////export const deleteComment = async (id) => {
////    try {
////        const response = await api.delete('/Comment/DeleteComment', { params: { id } });
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to delete comment.');
////        }
////    } catch (error) {
////        console.error('Delete Comment API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

//import api from './apiConfig';

//// =============================================================================
//// 📋 خدمات إدارة التعليقات (Comment Services)
//// =============================================================================

///**
// * 📥 جلب جميع التعليقات من السيرفر
// *
// * 🔹 الوظيفة: تستخدم لجلب قائمة كاملة بجميع التعليقات
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Comment/GetAllComment
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: Array - مصفوفة من التعليقات
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const comments = await getAllComments();
// * if (comments.success) {
// *   console.log(comments.data);
// * }
// *
// * @returns {Promise<{success: boolean, data: Array, message: string}>}
// */
//export const getAllComments = async () => {
//    try {
//        const response = await api.get('/Comment/GetAllComment');
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to fetch comments.');
//        }
//    } catch (error) {
//        console.error('❌ Get All Comments API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🔍 جلب تعليق واحد بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لجلب بيانات تعليق محدد باستخدام ID
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Comment/GetByIdComment
// *
// * 💡 المعاملات المطلوبة:
// * - id: number - المعرف الفريد للتعليق (يُرسل كـ query parameter)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التعليق
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const comment = await getCommentById(1);
// * if (comment.success) {
// *   console.log(comment.data);
// * }
// *
// * @param {number} id - معرف التعليق المطلوب
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const getCommentById = async (id) => {
//    try {
//        const response = await api.get('/Comment/GetByIdComment', { params: { id } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || `Failed to fetch comment with id: ${id}.`);
//        }
//    } catch (error) {
//        console.error('❌ Get Comment By ID API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * ➕ إنشاء تعليق جديد
// *
// * 🔹 الوظيفة: تستخدم لإنشاء تعليق جديد على مقال
// * 🔹 الطريقة: POST
// * 🔹 المسار: /Comment/CreateComment
// * 🔹 نوع البيانات: multipart/form-data
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - Content: string - محتوى التعليق (مطلوب)
// * - articleID: number - معرف المقال (مطلوب)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التعليق المنشأ
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const newComment = await createComment({
// *   Content: 'هذا تعليق رائع',
// *   articleID: 1
// * });
// *
// * @param {Object} commentData - بيانات التعليق الجديد
// * @param {string} commentData.Content - محتوى التعليق (مطلوب)
// * @param {number} commentData.articleID - معرف المقال (مطلوب)
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const createComment = async (commentData) => {
//    const formData = new FormData();
//    formData.append('Content', commentData.Content);
//    formData.append('articleID', commentData.articleID.toString());

//    try {
//        const response = await api.post('/Comment/CreateComment', formData, {
//            headers: {
//                'Content-Type': 'multipart/form-data'
//            }
//        });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to create comment.');
//        }
//    } catch (error) {
//        console.error('❌ Create Comment API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * ✏️ تحديث تعليق موجود
// *
// * 🔹 الوظيفة: تستخدم لتحديث بيانات تعليق موجود
// * 🔹 الطريقة: PUT
// * 🔹 المسار: /Comment/UpdateComment/{id}
// * 🔹 نوع البيانات: application/json (لأن الخلفي يتوقع [FromBody])
// *
// * ⚠️ ملاحظة هامة: التطبيق الخلفي يتوقع [FromBody] وليس [FromForm]
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - Id: number - معرف التعليق (يُرسل في المسار وفي الجسم)
// * - Content: string - محتوى التعليق الجديد (مطلوب)
// * - articleID: number - معرف المقال (مطلوب)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التعليق المحدث
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const updated = await updateComment(1, {
// *   Content: 'محتوى محدث',
// *   articleID: 1
// * });
// *
// * @param {number} commentId - معرف التعليق المراد تحديثه
// * @param {Object} updateData - البيانات الجديدة للتحديث
// * @param {string} updateData.Content - محتوى التعليق الجديد
// * @param {number} updateData.articleID - معرف المقال
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const updateComment = async (commentId, updateData) => {
//    // بناء كائن البيانات المرسلة كـ JSON
//    const dataToSend = {
//        Id: commentId,
//        Content: updateData.Content,
//        articleID: updateData.articleID
//    };

//    try {
//        const response = await api.put(`/Comment/UpdateComment/${commentId}`, dataToSend);
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to update comment.');
//        }
//    } catch (error) {
//        console.error('❌ Update Comment API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🗑️ حذف تعليق بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لحذف تعليق محدد من النظام
// * 🔹 الطريقة: DELETE
// * 🔹 المسار: /Comment/DeleteComment/{id}
// *
// * 💡 المعاملات المطلوبة:
// * - id: number - المعرف الفريد للتعليق المراد حذفه (يُرسل في المسار)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات الاستجابة
// * - message: string - رسالة من السيرفر
// *
// * ⚠️ تحذير: هذه العملية لا يمكن التراجع عنها
// *
// * 📝 مثال الاستخدام:
// * const result = await deleteComment(1);
// * if (result.success) {
// *   console.log('تم الحذف بنجاح');
// * }
// *
// * @param {number} id - معرف التعليق المراد حذفه
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const deleteComment = async (id) => {
//    try {
//        const response = await api.delete(`/Comment/DeleteComment/${id}`);
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to delete comment.');
//        }
//    } catch (error) {
//        console.error('❌ Delete Comment API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 📋 جلب التعليقات الخاصة بمقال معين
// *
// * 🔹 الوظيفة: تستخدم لجلب جميع التعليقات المرتبطة بمقال محدد
// * 🔹 الطريقة: GET
// * 🔹 المسار: سيتم إضافته إذا كان موجوداً في الخلفي
// *
// * 💡 المعاملات المطلوبة:
// * - articleId: number - معرف المقال
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: Array - مصفوفة من التعليقات
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const articleComments = await getCommentsByArticleId(1);
// * if (articleComments.success) {
// *   console.log(articleComments.data);
// * }
// *
// * @param {number} articleId - معرف المقال
// * @returns {Promise<{success: boolean, data: Array, message: string}>}
// */
//export const getCommentsByArticleId = async (articleId) => {
//    try {
//        // ⚠️ ملاحظة: إذا كان هذا المسار غير موجود في الخلفي، يجب إضافته
//        const response = await api.get('/Comment/GetCommentsByArticle', { params: { articleId } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || `Failed to fetch comments for article: ${articleId}.`);
//        }
//    } catch (error) {
//        console.error('❌ Get Comments By Article ID API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};




import api from '../api/apiConfig';

// دالة لجلب جميع التعليقات
export const getAllComments = async () => {
    try {
        const response = await api.get('/Comment/GetAllComment');
        return response.data;
    } catch (error) {
        console.error("Error fetching all comments:", error);
        throw error;
    }
};

// دالة لجلب تعليق معين بواسطة المعرف (ID)
export const getCommentById = async (id) => {
    try {
        const response = await api.get('/Comment/GetByIdComment', { params: { id } });
        return response.data;
    } catch (error) {
        console.error(`Error fetching comment with id ${id}:`, error);
        throw error;
    }
};

// دالة لإنشاء تعليق جديد
// createCommentDto: { content: string, articleID: number }
export const createComment = async (createCommentDto) => {
    // الـ Controller يستخدم [FromForm]، لذلك نستخدم FormData
    const formData = new FormData();
    formData.append('Content', createCommentDto.content);
    formData.append('articleID', createCommentDto.articleID);

    try {
        const response = await api.post('/Comment/CreateComment', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error creating comment:", error);
        throw error;
    }
};

// دالة لتحديث تعليق موجود
// updateCommentDto: { id: number, content: string, articleID: number }
export const updateComment = async (updateCommentDto) => {
    // الـ Controller يستخدم [FromBody]، لذلك نرسل JSON
    try {
        const response = await api.put('/Comment/UpdateComment', updateCommentDto);
        return response.data;
    } catch (error) {
        console.error(`Error updating comment with id ${updateCommentDto.id}:`, error);
        throw error;
    }
};

// دالة لحذف تعليق بواسطة المعرف (ID)
export const deleteComment = async (id) => {
    try {
        const response = await api.delete('/Comment/DeleteComment', { params: { id } });
        return response.data;
    } catch (error) {
        console.error(`Error deleting comment with id ${id}:`, error);
        throw error;
    }
};