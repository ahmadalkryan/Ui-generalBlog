

////import api from './apiConfig';

/////**
//// * جلب جميع التصنيفات من السيرفر
//// * @returns {Promise<{success: boolean, data: Array, message: string}>} وعد يحوي مصفوفة التصنيفات
//// */
////export const getAllCategories = async () => {
////    try {
////        const response = await api.get('/Category/GetAllCategory');
////        if (response.data && typeof response.data.Result !== 'undefined') {
////            return {
////                success: response.data.Result,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data?.Message || 'Failed to fetch categories.');
////        }
////    } catch (error) {
////        console.error('Get All Categories API error:', error.response?.data?.Message || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * جلب تصنيف واحد بواسطة المعرف
//// * @param {number} id معرف التصنيف
//// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي بيانات التصنيف
//// */
////export const getCategoryById = async (id) => {
////    try {
////        const response = await api.get('/Category/GetCategory', { params: { id } });
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data?.Message || `Failed to fetch category with id: ${id}.`);
////        }
////    } catch (error) {
////        console.error('Get Category By ID API error:', error.response?.data?.Message || error.message);
////        throw error.response?.data?.Message || error;
////    }
////};

/////**
//// * إنشاء تصنيف جديد
//// * الخلفية تتوقع [FromForm] لذا يجب استخدام FormData
//// * @param {Object} categoryData بيانات التصنيف الجديد
//// * @param {string} categoryData.categoryName - اسم التصنيف
//// * @param {string} categoryData.description - وصف التصنيف
//// * @returns {Promise<Object>} وعد يحوي التصنيف المنشأ
//// */
////export const createCategory = async (categoryData) => {
////    const formData = new FormData();
////    formData.append('categoryName', categoryData.categoryName);
////    formData.append('description', categoryData.description);

////    try {
////        const response = await api.post('/Category/InsertCategory', formData, {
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
////            throw new Error(response.data.Message || 'Failed to create category.');
////        }
////    } catch (error) {
////        console.error('Create Category API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * تحديث تصنيف موجود
//// * الخلفية تتوقع [FromBody] لذا نرسل كائن JSON عادي
//// * @param {number} categoryId معرف التصنيف للتحديث
//// * @param {Object} updateData البيانات للتحديث
//// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يحوي التصنيف المحدث
//// */
////export const updateCategory = async (categoryId, updateData) => {
////    try {
////        // إضافة المعرف إلى البيانات إذا كان مطلوباً
////        const dataToSend = {
////            id: categoryId,
////            ...updateData
////        };

////        const response = await api.put('/Category/UpdateCategory', dataToSend);
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data?.Message || 'Failed to update category.');
////        }
////    } catch (error) {
////        console.error('Update Category API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

/////**
//// * حذف تصنيف بواسطة المعرف
//// * @param {number} id معرف التصنيف للحذف
//// * @returns {Promise<{success: boolean, data: object, message: string}>} وعد يؤكد الحذف
//// */
////export const deleteCategory = async (id) => {
////    try {
////        const response = await api.delete('/Category/DeleteCategory', { params: { id } });
////        if (response.data && response.data.Result) {
////            return {
////                success: true,
////                data: response.data.Data,
////                message: response.data.Message
////            };
////        } else {
////            throw new Error(response.data.Message || 'Failed to delete category.');
////        }
////    } catch (error) {
////        console.error('Delete Category API error:', error.response?.data || error.message);
////        throw error.response?.data || error;
////    }
////};

















//import api from './apiConfig';

//// =============================================================================
//// 📋 خدمات إدارة التصنيفات (Category Services)
//// =============================================================================

///**
// * 📥 جلب جميع التصنيفات من السيرفر
// *
// * 🔹 الوظيفة: تستخدم لجلب قائمة كاملة بجميع التصنيفات
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Category/GetAllCategory
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: Array - مصفوفة من التصنيفات
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const categories = await getAllCategories();
// * if (categories.success) {
// *   console.log(categories.data);
// * }
// *
// * @returns {Promise<{success: boolean, data: Array, message: string}>}
// */
//export const getAllCategories = async () => {
//    try {
//        const response = await api.get('/Category/GetAllCategory');
//        if (response.data && typeof response.data.Result !== 'undefined') {
//            return {
//                success: response.data.Result,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data?.Message || 'Failed to fetch categories.');
//        }
//    } catch (error) {
//        console.error('❌ Get All Categories API error:', error.response?.data?.Message || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🔍 جلب تصنيف واحد بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لجلب بيانات تصنيف محدد باستخدام ID
// * 🔹 الطريقة: GET
// * 🔹 المسار: /Category/GetCategory
// *
// * 💡 المعاملات المطلوبة:
// * - id: number - المعرف الفريد للتصنيف
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التصنيف
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const category = await getCategoryById(1);
// * if (category.success) {
// *   console.log(category.data);
// * }
// *
// * @param {number} id - معرف التصنيف المطلوب
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const getCategoryById = async (id) => {
//    try {
//        const response = await api.get('/Category/GetCategory', { params: { id } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data?.Message || `Failed to fetch category with id: ${id}.`);
//        }
//    } catch (error) {
//        console.error('❌ Get Category By ID API error:', error.response?.data?.Message || error.message);
//        throw error.response?.data?.Message || error;
//    }
//};

///**
// * ➕ إنشاء تصنيف جديد
// *
// * 🔹 الوظيفة: تستخدم لإنشاء تصنيف جديد في النظام
// * 🔹 الطريقة: POST
// * 🔹 المسار: /Category/InsertCategory
// * 🔹 نوع البيانات: multipart/form-data
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - categoryName: string - اسم التصنيف (مطلوب)
// * - description: string - وصف التصنيف (اختياري)
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التصنيف المنشأ
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const newCategory = await createCategory({
// *   categoryName: 'التقنية',
// *   description: 'مقالات عن التكنولوجيا'
// * });
// *
// * @param {Object} categoryData - بيانات التصنيف الجديد
// * @param {string} categoryData.categoryName - اسم التصنيف (مطلوب)
// * @param {string} categoryData.description - وصف التصنيف (اختياري)
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const createCategory = async (categoryData) => {
//    const formData = new FormData();
//    formData.append('CategoryName', categoryData.categoryName); // ⚠️ ملاحظة: يجب أن يطابق اسم الخاصية في الـ DTO
//    formData.append('Description', categoryData.description);   // ⚠️ ملاحظة: يجب أن يطابق اسم الخاصية في الـ DTO

//    try {
//        const response = await api.post('/Category/InsertCategory', formData, {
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
//            throw new Error(response.data.Message || 'Failed to create category.');
//        }
//    } catch (error) {
//        console.error('❌ Create Category API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * ✏️ تحديث تصنيف موجود
// *
// * 🔹 الوظيفة: تستخدم لتحديث بيانات تصنيف موجود
// * 🔹 الطريقة: PUT
// * 🔹 المسار: /Category/UpdateCategory
// * 🔹 نوع البيانات: multipart/form-data
// *
// * ⚠️ ملاحظة هامة: التطبيق الخلفي يتوقع [FromForm] وليس [FromBody]
// *
// * 💡 البيانات المطلوبة للإرسال:
// * - CategoryName: string - اسم التصنيف الجديد
// * - Description: string - وصف التصنيف الجديد
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات التصنيف المحدث
// * - message: string - رسالة من السيرفر
// *
// * 📝 مثال الاستخدام:
// * const updated = await updateCategory(1, {
// *   categoryName: 'اسم جديد',
// *   description: 'وصف جديد'
// * });
// *
// * @param {number} categoryId - معرف التصنيف المراد تحديثه
// * @param {Object} updateData - البيانات الجديدة للتحديث
// * @param {string} updateData.categoryName - اسم التصنيف الجديد
// * @param {string} updateData.description - وصف التصنيف الجديد
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const updateCategory = async (categoryId, updateData) => {
//    const formData = new FormData();
//    formData.append('Id', categoryId); // ⚠️ ملاحظة: إضافة ID إلى FormData
//    formData.append('CategoryName', updateData.categoryName);
//    formData.append('Description', updateData.description);

//    try {
//        const response = await api.put('/Category/UpdateCategory', formData, {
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
//            throw new Error(response.data?.Message || 'Failed to update category.');
//        }
//    } catch (error) {
//        console.error('❌ Update Category API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

///**
// * 🗑️ حذف تصنيف بواسطة المعرف
// *
// * 🔹 الوظيفة: تستخدم لحذف تصنيف محدد من النظام
// * 🔹 الطريقة: DELETE
// * 🔹 المسار: /Category/DeleteCategory
// *
// * 💡 المعاملات المطلوبة:
// * - id: number - المعرف الفريد للتصنيف المراد حذفه
// *
// * 💡 البيانات المرجعة:
// * - success: boolean - نجاح العملية
// * - data: object - بيانات الاستجابة
// * - message: string - رسالة من السيرفر
// *
// * ⚠️ تحذير: هذه العملية لا يمكن التراجع عنها
// *
// * 📝 مثال الاستخدام:
// * const result = await deleteCategory(1);
// * if (result.success) {
// *   console.log('تم الحذف بنجاح');
// * }
// *
// * @param {number} id - معرف التصنيف المراد حذفه
// * @returns {Promise<{success: boolean, data: object, message: string}>}
// */
//export const deleteCategory = async (id) => {
//    try {
//        const response = await api.delete('/Category/DeleteCategory', { params: { id } });
//        if (response.data && response.data.Result) {
//            return {
//                success: true,
//                data: response.data.Data,
//                message: response.data.Message
//            };
//        } else {
//            throw new Error(response.data.Message || 'Failed to delete category.');
//        }
//    } catch (error) {
//        console.error('❌ Delete Category API error:', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};


import api from '../api/apiConfig'; // استيراد إعدادات api العامة

// دالة لجلب جميع الأصناف
export const getAllCategories = async () => {
    try {
        const response = await api.get('/Category/GetAllCategory');
        return response.data;
    } catch (error) {
        console.error("Error fetching all categories:", error);
        throw error;
    }
};

// دالة لجلب صنف معين بواسطة المعرف (ID)
export const getCategoryById = async (id) => {
    try {
        const response = await api.get('/Category/GetCategory', { params: { id } });
        return response.data;
    } catch (error) {
        console.error(`Error fetching category with id ${id}:`, error);
        throw error;
    }
};

// دالة لإنشاء صنف جديد
// CreateCategoryDto: { categoryName: string, description: string }
export const createCategory = async (createCategoryDto) => {
    const formData = new FormData();
    formData.append('CategoryName', createCategoryDto.categoryName);
    formData.append('Description', createCategoryDto.description);

    try {
        const response = await api.post('/Category/InsertCategory', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error creating category:", error);
        throw error;
    }
};

// دالة لتحديث صنف موجود
// UpdateCategoryDto: { id: number, categoryName: string, description: string }
export const updateCategory = async (updateCategoryDto) => {
    const formData = new FormData();
    formData.append('ID', updateCategoryDto.id);
    formData.append('CategoryName', updateCategoryDto.categoryName);
    formData.append('Description', updateCategoryDto.description);

    try {
        const response = await api.put('/Category/UpdateCategory', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error(`Error updating category with id ${updateCategoryDto.id}:`, error);
        throw error;
    }
};

// دالة لحذف صنف بواسطة المعرف (ID)
export const deleteCategory = async (id) => {
    try {
        const response = await api.delete('/Category/DeleteCategory', { params: { id } });
        return response.data;
    } catch (error) {
        console.error(`Error deleting category with id ${id}:`, error);
        throw error;
    }
};





