////////// src/api/articleService.js

////////import api from './apiConfig'; // افترض أن لديك هذا الملف لإعداد Axios

/////////**
//////// * Fetches all published articles from the server.
//////// * @returns {Promise<Array>} A promise that resolves to an array of articles.
//////// */
////////export const getAllArticles = async () => {
////////    try {
////////        const response = await api.get('/Article/GetAllArticle');
////////        // The backend wraps the data in a custom ApiResponse object

////////        if (response.data && response.data.IsSuccess) {
////////            return response.data.Data || [];
////////        } else {
////////            throw new Error(response.data.Message || 'Failed to fetch articles.');
////////        }
////////    } catch (error) {
////////        console.error('Get All Articles API error:', error.response?.data || error.message);
////////        throw error.response?.data || error;
////////    }
////////};

/////////**
//////// * Fetches a single article by its ID.
//////// * @param {number} id The ID of the article to fetch.
//////// * @returns {Promise<Object>} A promise that resolves to the article object.
//////// */
////////export const getArticleById = async (id) => {
////////    try {
////////        const response = await api.get(`/Article/GetArticleByID`, { params: { Id: id } });
////////        if (response.data && response.data.IsSuccess) {
////////            return response.data.Data;
////////        } else {
////////            throw new Error(response.data.Message || `Failed to fetch article with id: ${id}.`);
////////        }
////////    } catch (error) {
////////        console.error('Get Article By ID API error:', error.response?.data || error.message);
////////        throw error.response?.data || error;
////////    }
////////};

/////////**
//////// * Creates a new article. Handles file upload correctly.
//////// * @param {Object} articleData The data for the new article.
//////// * @param {string} articleData.title - The title of the article.
//////// * @param {string} articleData.content - The content of the article.
//////// * @param {File} articleData.image - The image file for the article.
//////// * @param {number} articleData.categoryId - The ID of the category.
//////// * @param {boolean} articleData.isPublished - The published status.
//////// * @returns {Promise<Object>} A promise that resolves to the newly created article.
//////// */
////////export const createArticle = async (articleData) => {
////////    // We must use FormData because we are sending a file
////////    const formData = new FormData();

////////    // Append all fields to the FormData object
////////    formData.append('title', articleData.title);
////////    formData.append('content', articleData.content);
////////    formData.append('categoryId', articleData.categoryId);
////////    formData.append('isPublished', articleData.isPublished);

////////    // Only append the image if it exists
////////    if (articleData.image) {
////////        formData.append('image', articleData.image);
////////    }

////////    try {
////////        const response = await api.post('/Article/InsertArticle', formData, {
////////            headers: {
////////                // Axios will automatically set the correct 'Content-Type' for FormData
////////                'Content-Type': 'multipart/form-data',
////////            },
////////        });

////////        if (response.data && response.data.IsSuccess) {
////////            return response.data.Data;
////////        } else {
////////            throw new Error(response.data.Message || 'Failed to create article.');
////////        }
////////    } catch (error) {
////////        console.error('Create Article API error:', error.response?.data || error.message);
////////        throw error.response?.data || error;
////////    }
////////};

////////// src/api/articleService.js

/////////**
//////// * Updates an existing article.
//////// * The article ID must be included in the updateData object.
//////// * IMPORTANT: This assumes the backend controller for UpdateArticle uses [FromForm].
//////// * @param {Object} updateData The data to update, including the article's ID.
//////// * @param {number} updateData.id - The ID of the article to update.
//////// * @returns {Promise<Object>} A promise that resolves to the updated article.
//////// */
////////export const updateArticle = async (updateData) => {
////////    const formData = new FormData();

////////    // Append all fields to the FormData object
////////    // The backend DTO now expects the ID within the form data
////////    formData.append('id', updateData.id);
////////    formData.append('title', updateData.title);
////////    formData.append('content', updateData.content);
////////    formData.append('categoryId', updateData.categoryId);
////////    formData.append('isPublished', updateData.isPublished);

////////    // If a new image file is being uploaded, add it.
////////    // If updateData.image is null or undefined, this will be skipped,
////////    // and the backend should not update the image.
////////    if (updateData.image) {
////////        formData.append('image', updateData.image);
////////    }

////////    try {
////////        // The endpoint does not need a separate ID in the URL or params anymore.
////////        const response = await api.put(`/Article/UpdateArticle`, formData, {
////////            headers: {
////////                // Axios will set the correct Content-Type for FormData automatically
////////                'Content-Type': 'multipart/form-data',
////////            },
////////        });

////////        if (response.data && response.data.IsSuccess) {
////////            return response.data.Data;
////////        } else {
////////            throw new Error(response.data.Message || 'Failed to update article.');
////////        }
////////    } catch (error) {
////////        console.error('Update Article API error:', error.response?.data || error.message);
////////        throw error.response?.data || error;
////////    }
////////};



/////////**
//////// * Deletes an article by its ID.
//////// * @param {number} id The ID of the article to delete.
//////// * @returns {Promise<boolean>} A promise that resolves to true if deletion was successful.
//////// */
////////export const deleteArticle = async (id) => {
////////    try {
////////        const response = await api.delete(`/Article/DeleteArticle`, { params: { id } });
////////        if (response.data && response.data.IsSuccess) {
////////            return response.data.Data; // Assuming the backend returns true
////////        } else {
////////            throw new Error(response.data.Message || 'Failed to delete article.');
////////        }
////////    } catch (error) {
////////        console.error('Delete Article API error:', error.response?.data || error.message);
////////        throw error.response?.data || error;
////////    }
////////};

//////import api from './apiConfig';

///////**
////// * جلب جميع المقالات من السيرفر
////// * @returns {Promise<{success: boolean, data: Array, message: string}>} وعد يحوي مصفوفة المقالات
////// */
//////export const getAllArticles = async () => {
//////    try {
//////        const response = await api.get('/Article/GetAllArticle');

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data || [],
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || 'Failed to fetch articles.');
//////        }
//////    } catch (error) {
//////        console.error('Get All Articles API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};

///////**
////// * جلب مقال واحد بواسطة المعرف
////// * @param {number} id معرف المقال
////// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي بيانات المقال
////// */
//////export const getArticleById = async (id) => {
//////    try {
//////        const response = await api.get('/Article/GetArticleByID', {
//////            params: {
//////                Id: id
//////            }
//////        });

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data,
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || `Failed to fetch article with id: ${id}.`);
//////        }
//////    } catch (error) {
//////        console.error('Get Article By ID API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};

///////**
////// * إنشاء مقال جديد - يدعم رفع الملفات
////// * @param {Object} articleData بيانات المقال الجديد
////// * @param {string} articleData.title - عنوان المقال
////// * @param {string} articleData.content - محتوى المقال
////// * @param {File} articleData.image - صورة المقال
////// * @param {number} articleData.categoryId - معرف التصنيف
////// * @param {boolean} articleData.isPublished - حالة النشر
////// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي المقال المنشأ
////// */
//////export const createArticle = async (articleData) => {
//////    const formData = new FormData();

//////    // إضافة جميع الحقول إلى FormData
//////    formData.append('title', articleData.title);
//////    formData.append('content', articleData.content);
//////    formData.append('categoryId', articleData.categoryId.toString());
//////    formData.append('isPublished', articleData.isPublished.toString());

//////    // إضافة الصورة إذا كانت موجودة
//////    if (articleData.image) {
//////        formData.append('image', articleData.image);
//////    }

//////    try {
//////        const response = await api.post('/Article/InsertArticle', formData, {
//////            headers: {
//////                'Content-Type': 'multipart/form-data',
//////            },
//////        });

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data,
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || 'Failed to create article.');
//////        }
//////    } catch (error) {
//////        console.error('Create Article API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};

///////**
////// * تحديث مقال موجود
////// * @param {Object} updateData البيانات للتحديث
////// * @param {number} updateData.id - معرف المقال للتحديث
////// * @param {string} updateData.title - عنوان المقال
////// * @param {string} updateData.content - محتوى المقال
////// * @param {number} updateData.categoryId - معرف التصنيف
////// * @param {boolean} updateData.isPublished - حالة النشر
////// * @param {File} updateData.image - صورة جديدة (اختياري)
////// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي المقال المحدث
////// */
//////export const updateArticle = async (updateData) => {
//////    const formData = new FormData();

//////    // إضافة جميع الحقول إلى FormData
//////    formData.append('id', updateData.id.toString());
//////    formData.append('title', updateData.title);
//////    formData.append('content', updateData.content);
//////    formData.append('categoryId', updateData.categoryId.toString());
//////    formData.append('isPublished', updateData.isPublished.toString());

//////    // إضافة الصورة الجديدة إذا كانت موجودة
//////    if (updateData.image) {
//////        formData.append('image', updateData.image);
//////    }

//////    try {
//////        const response = await api.put('/Article/UpdateArticle', formData, {
//////            headers: {
//////                'Content-Type': 'multipart/form-data',
//////            },
//////        });

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data,
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || 'Failed to update article.');
//////        }
//////    } catch (error) {
//////        console.error('Update Article API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};

///////**
////// * حذف مقال بواسطة المعرف
////// * @param {number} id معرف المقال للحذف
////// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يؤكد الحذف
////// */
//////export const deleteArticle = async (id) => {
//////    try {
//////        const response = await api.delete('/Article/DeleteArticle', {
//////            params: {
//////                id: id
//////            }
//////        });

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data,
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || 'Failed to delete article.');
//////        }
//////    } catch (error) {
//////        console.error('Delete Article API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};

///////**
////// * جلب المقالات حسب التصنيف
////// * @param {number} categoryId معرف التصنيف
////// * @returns {Promise<{success: boolean, data: Array, message: string}>} وعد يحوي مصفوفة المقالات
////// */
//////export const getArticlesByCategory = async (categoryId) => {
//////    try {
//////        const response = await api.get('/Article/GetArticlesByCategory', {
//////            params: {
//////                categoryId: categoryId
//////            }
//////        });

//////        if (response.data && response.data.IsSuccess) {
//////            return {
//////                success: true,
//////                data: response.data.Data || [],
//////                message: response.data.Message
//////            };
//////        } else {
//////            throw new Error(response.data.Message || `Failed to fetch articles for category: ${categoryId}.`);
//////        }
//////    } catch (error) {
//////        console.error('Get Articles By Category API error:', error.response?.data || error.message);
//////        throw error.response?.data || error;
//////    }
//////};


////// src/api/articleService.js






////import api from './apiConfig';

/////**
//// * جلب جميع المقالات من السيرفر
//// * @returns {Promise<{success: boolean, data: Array, message: string}>} وعد يحوي مصفوفة المقالات
//// */
////export const getAllArticles = async () => {
////    try {
////        const response = await api.get('/Article/GetAllArticle');
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to fetch articles.');
////        }
////    } catch (error) {
////        console.error('Get All Articles API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * جلب مقال واحد بواسطة المعرف
//// * @param {number} id معرف المقال
//// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي بيانات المقال
//// */
////export const getArticleById = async (id) => {
////    try {
////        const response = await api.get(`/Article/GetArticleById/${id}`);
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || `Failed to fetch article with id: ${id}.`);
////        }
////    } catch (error) {
////        console.error('Get Article By ID API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * إنشاء مقال جديد
//// * الخلفية تتوقع [FromForm] لذا يجب استخدام FormData
//// * @param {Object} articleData بيانات المقال الجديد
//// * @param {string} articleData.title - عنوان المقال
//// * @param {string} articleData.content - محتوى المقال
//// * @param {number} articleData.categoryId - معرف التصنيف
//// * @param {File} articleData.image - ملف الصورة
//// * @returns {Promise<Object>} وعد يحوي المقال المنشأ
//// */
////export const createArticle = async (articleData) => {
////    const formData = new FormData();
////    formData.append('title', articleData.Title);
////    formData.append('content', articleData.Content);
////    formData.append('categoryId', articleData.CategoryId);
////    if (articleData.image) {
////        formData.append('image', articleData.Image);
////    }
////    // isPublished يضاف تلقائياً في الخلفية عند الإنشاء

////    try {
////        const response = await api.post('/Article/InsertArticle', formData, {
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
////            throw new Error(response.data.Message || 'Failed to create article.');
////        }
////    } catch (error) {
////        console.error('Create Article API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * تحديث مقال موجود
//// * الخلفية تتوقع [FromForm] لذا يجب استخدام FormData
//// * @param {number} articleId معرف المقال للتحديث
//// * @param {Object} updateData البيانات للتحديث
//// * @returns {Promise<Object>} وعد يحوي المقال المحدث
//// */
////export const updateArticle = async (articleId, updateData) => {
////    const formData = new FormData();
////    // يجب إرسال كل الخصائص المتوقعة في DTO
////    formData.append('id', articleId);
////    formData.append('title', updateData.title);
////    formData.append('content', updateData.content);
////    formData.append('categoryId', updateData.categoryId);
////    formData.append('isPublished', updateData.isPublished); // إرسال الحالة الحالية أو الجديدة

////    if (updateData.image instanceof File) {
////        formData.append('image', updateData.image);
////    }

////    try {
////        const response = await api.put(`/Article/UpdateArticle`, formData, {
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
////            throw new Error(response.data.Message || 'Failed to update article.');
////        }
////    } catch (error) {
////        console.error('Update Article API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * حذف مقال بواسطة المعرف
//// * @param {number} id معرف المقال للحذف
//// * @returns {Promise<boolean>} وعد يؤكد الحذف
//// */
////export const deleteArticle = async (id) => {
////    try {
////        const response = await api.delete(`/Article/DeleteArticle/${id}`);
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to delete article.');
////        }
////    } catch (error) {
////        console.error('Delete Article API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

//import api from './apiConfig';

//// =============================================================================
//// 📋 خدمات إدارة المقالات (Article Services)
//// =============================================================================

///**
// * 📥 جلب جميع المقالات من السيرفر
// *
// * 🔹 الوظيفة: تستخدم لجلب قائمة كاملة بجميع المقالات
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Article/GetAllArticle
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: Array - مصفوفة من المقالات
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const articles = await getAllArticles();
// * if (articles.success) {
// *   console.log(articles.data);
// * }
// *
// * @returns {Promise<{success: boolean, data: Array, message: string}>}
// */
//export const getAllArticles = async () => {
//    try {
//        const response = await api.get('/Article/GetAllArticle');
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to fetch articles.');
//        }
//    } catch (error) {
//        console.error('❌ Get All Articles API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🔍 جلب مقال واحد بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لجلب بيانات مقال محدد باستخدام ID
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Article/GetArticleByID
// *
// * 💡 المعاملات المطلوبة:
// * - Id: number - المعرف الفريد للمقال (يُرسل كـ query parameter)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات المقال
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const article = await getArticleById(1);
// * if (article.success) {
// *   console.log(article.data);
// * }
// *
// * @param {number} id - معرف المقال المطلوب
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const getArticleById = async (id) => {
//    try {
//        const response = await api.get('/Article/GetArticleByID', { params: { Id: id } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || `Failed to fetch article with id: ${id}.`);
//        }
//    } catch (error) {
//        console.error('❌ Get Article By ID API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * ➕ إنشاء مقال جديد
// *
// * 🔹 الوظيفة: تستخدم لإنشاء مقال جديد في النظام
// * 🔹 الطريقة: POST
// * 🔹 المسار: /Article/InsertArticle
// * 🔹 نوع البيانات: multipart/form-data
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - Title: string - عنوان المقال (مطلوب)
// * - Content: string - محتوى المقال (مطلوب)
// * - categoryId: number - معرف التصنيف (مطلوب)
// * - Image: File - صورة المقال (اختياري)
// * - IsPublished: boolean - حالة النشر (اختياري،默认 true)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات المقال المنشأ
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const newArticle = await createArticle({
// *   Title: 'عنوان المقال',
// *   Content: 'محتويات المقال',
// *   categoryId: 1,
// *   Image: file, // ملف صورة
// *   IsPublished: true
// * });
// *
// * @param {Object} articleData - بيانات المقال الجديد
// * @param {string} articleData.Title - عنوان المقال
// * @param {string} articleData.Content - محتوى المقال
// * @param {number} articleData.categoryId - معرف التصنيف
// * @param {File} articleData.Image - ملف الصورة (اختياري)
// * @param {boolean} articleData.IsPublished - حالة النشر (اختياري)
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const createArticle = async (articleData) => {
//    const formData = new FormData();
//    formData.append('Title', articleData.Title);
//    formData.append('Content', articleData.Content);
//    formData.append('categoryId', articleData.categoryId.toString());

//    if (articleData.Image && articleData.Image instanceof File) {
//        formData.append('Image', articleData.Image);
//    }

//    // إضافة IsPublished إذا تم توفيره، وإلا استخدام القيمة الافتراضية true
//    formData.append('IsPublished', (articleData.IsPublished !== undefined ? articleData.IsPublished : true).toString());

//    try {
//        const response = await api.post('/Article/InsertArticle', formData, {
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
//            throw new Error(response.data.Message || 'Failed to create article.');
//        }
//    } catch (error) {
//        console.error('❌ Create Article API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * ✏️ تحديث مقال موجود
// *
// * 🔹 الوظيفة: تستخدم لتحديث بيانات مقال موجود
// * 🔹 الطريقة: PUT
// * 🔹 المسار: /Article/UpdateArticle
// * 🔹 نوع البيانات: application/json (لأن الخلفي يتوقع [FromBody])
// *
// * ⚠️ ملاحظة هامة: التطبيق الخلفي يتوقع [FromBody] وليس [FromForm]
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - Id: number - معرف المقال (مطلوب)
// * - Title: string - عنوان المقال (مطلوب)
// * - Content: string - محتوى المقال (مطلوب)
// * - categoryId: number - معرف التصنيف (مطلوب)
// * - IsPublished: boolean - حالة النشر (مطلوب)
// *
// * ⚠️ ملاحظة: لا يمكن تحديث الصورة عبر هذه الدالة لأن الخلفي يتوقع [FromBody] وليس [FromForm]
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات المقال المحدث
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const updated = await updateArticle(1, {
// *   Title: 'عنوان جديد',
// *   Content: 'محتوى جديد',
// *   categoryId: 2,
// *   IsPublished: false
// * });
// *
// * @param {number} articleId - معرف المقال المراد تحديثه
// * @param {Object} updateData - البيانات الجديدة للتحديث
// * @param {string} updateData.Title - عنوان المقال
// * @param {string} updateData.Content - محتوى المقال
// * @param {number} updateData.categoryId - معرف التصنيف
// * @param {boolean} updateData.IsPublished - حالة النشر
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const updateArticle = async (articleId, updateData) => {
//    // بناء كائن البيانات المرسلة كـ JSON
//    const dataToSend = {
//        Id: articleId,
//        Title: updateData.Title,
//        Content: updateData.Content,
//        categoryId: updateData.categoryId,
//        IsPublished: updateData.IsPublished !== undefined ? updateData.IsPublished : true
//    };

//    try {
//        const response = await api.put('/Article/UpdateArticle', dataToSend);
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to update article.');
//        }
//    } catch (error) {
//        console.error('❌ Update Article API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🗑️ حذف مقال بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لحذف مقال محدد من النظام
// * 🔹 الطريقة: DELETE
// * 🔹 المسار: /Article/DeleteArticle
// *
// * 💡 المعاملات المطلوبة:
// * - id: number - المعرف الفريد للمقال المراد حذفه (يُرسل كـ query parameter)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات الاستجابة
// * - message: string - رسالة من السيرفر
// *
// * ⚠️ تحذير: هذه العملية لا يمكن التراجع عنها
// *
// * 📝 مثال الاستخدام:
// * const result = await deleteArticle(1);
// * if (result.success) {
// *   console.log('تم الحذف بنجاح');
// * }
// *
// * @param {number} id - معرف المقال المراد حذفه
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const deleteArticle = async (id) => {
//    try {
//        const response = await api.delete('/Article/DeleteArticle', { params: { id } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to delete article.');
//        }
//    } catch (error) {
//        console.error('❌ Delete Article API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};





import api from '../api/apiConfig';

// دالة لجلب جميع المقالات
export const getAllArticles = async () => {
    try {
        const response = await api.get('/Article/GetAllArticle');
        console.log('Articles data:',response.data.Data);
        return response.data;
    } catch (error) {
      
        console.error("Error fetching all articles:", error);
        throw error;
    }
};

export const geArticlesByCategory = async (categoryname) => {
    try {
        const response = await api.get('/Article/GetArticleByCategoryName', {
            params: { id: categoryname }
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching articles for category ${categoryname}:`, error);
        throw error;
    }
};

// دالة لجلب مقال معين بواسطة المعرف (ID)
export const getArticleById = async (id) => {
    try {
        const response = await api.get('/Article/GetArticleByID', { params: { Id: id } });
        return response.data;
    } catch (error) {
        console.error(`Error fetching article with id ${id}:`, error);
        throw error;
    }
};
// دالة للبحث عن مقالات بواسطة نص البحث (prompt) تعيد قائمة المقالات المطابقة
export const searched = async (prompt) => {
    try {
        const response = await api.get('/Article/searchArticle', { params: { prompt:prompt } });
        return response.data;
    } catch (error) {
        console.error("Error fetching article with id ", error);
        throw error;
    }
};

// دالة لإنشاء مقال جديد
// crArticleDto: { title: string, content: string, image: File, categoryId: number, isPublished: boolean }
export const createArticle = async (crArticleDto) => {
    const formData = new FormData();
    formData.append('Title', crArticleDto.title);
    formData.append('Content', crArticleDto.content);
    formData.append('Image', crArticleDto.image);
    formData.append('categoryId', crArticleDto.categoryId);
    formData.append('IsPublished', crArticleDto.isPublished);

    try {
        const response = await api.post('/Article/InsertArticle', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error creating article:", error);
        throw error;
    }
};

// دالة لتحديث مقال موجود
// updateArticleDto: { id: number, title: string, content: string, image: File, categoryId: number, isPublished: boolean }
export const updateArticle = async (updateArticleDto) => {
    // ملاحظة: الـ Controller في الخلفية يتوقع [FromBody] وليس [FromForm]
    // يجب تعديل الـ Controller ليستقبل FormData أو تغيير طريقة الإرسال هنا
    // بناءً على الكود الحالي [FromBody]، يجب إرسال JSON وليس FormData
    // لكن وجود IFormFile يتطلب FormData. سنفترض أن الـ Controller سيتم تعديله إلى [FromForm]
    const formData = new FormData();
    formData.append('ID', updateArticleDto.id);
    formData.append('Title', updateArticleDto.title);
    formData.append('Content', updateArticleDto.content);
    if (updateArticleDto.image) {
        formData.append('Image', updateArticleDto.image);
    }
    formData.append('categoryId', updateArticleDto.categoryId);
    formData.append('IsPublished', updateArticleDto.isPublished);

    try {
        // إذا كان الـ Controller يتوقع JSON، يجب تغيير طريقة الإرسال وإزالة الصورة
        const response = await api.put('/Article/UpdateArticle', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error(`Error updating article with id ${updateArticleDto.id}:`, error);
        throw error;
    }
};


// دالة لحذف مقال بواسطة المعرف (ID)
export const deleteArticle = async (id) => {
    try {
        const response = await api.delete('/Article/DeleteArticle', { params: { id } });
        return response.data;
    } catch (error) {
        console.error(`Error deleting article with id ${id}:`, error);
        throw error;
    }
};
