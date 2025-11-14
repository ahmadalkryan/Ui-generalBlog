import React, { useState, useEffect } from 'react';
import { getAllCategories } from '../api/categoryService' // تأكد من المسار الصحيح

const CategoryTest = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const testGetAllCategories = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await getAllCategories();
            console.log('API Response:', result);

            if (result.success) {
                setCategories(result.data);
                alert(`تم جلب ${result.data.length} تصنيف بنجاح!`);
            } else {
                setError(result.message);
            }
        } catch (err) {
            console.error('Test failed:', err);
            setError(err.message || 'حدث خطأ أثناء الاختبار');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // اختبار تلقائي عند تحميل المكون
        testGetAllCategories();
    }, []);

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>اختبار خدمة التصنيفات</h2>

            <button
                onClick={testGetAllCategories}
                disabled={loading}
                style={{
                    padding: '10px 20px',
                    backgroundColor: loading ? '#ccc' : '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: loading ? 'not-allowed' : 'pointer'
                }}
            >
                {loading ? 'جاري الاختبار...' : 'اختبار جلب التصنيفات'}
            </button>

            {error && (
                <div style={{
                    color: 'red',
                    marginTop: '10px',
                    padding: '10px',
                    border: '1px solid red',
                    borderRadius: '5px'
                }}>
                    <strong>خطأ:</strong> {error}
                </div>
            )}

            {categories.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                    <h3>التصنيفات المستلمة ({categories.length})</h3>
                    <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8f9fa' }}>
                                <th style={{ padding: '10px' }}>ID</th>
                                <th style={{ padding: '10px' }}>اسم التصنيف</th>
                                <th style={{ padding: '10px' }}>الوصف</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map(category => (
                                <tr key={category.id}>
                                    <td style={{ padding: '10px' }}>{category.id}</td>
                                    <td style={{ padding: '10px' }}>{category.categoryName}</td>
                                    <td style={{ padding: '10px' }}>{category.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default CategoryTest;


