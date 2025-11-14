import React, { useEffect } from 'react';
import { getAllCategories } from '../api/categoryService';



export const YourComponent = () => {
    useEffect(() => {
        const testAPI = async () => {
            try {
                const result = await getAllCategories();
                console.log('نتيجة الاختبار:', result);

                if (result.success) {
                    // التعامل مع البيانات
                    console.log('التصنيفات:', result.data);
                }
            } catch (error) {
                console.error('فشل الاختبار:', error);
            }
        };

        testAPI();
    }, []);

    return (
        <div>
            {/* محتوى المكون */}
        </div>
    );
};