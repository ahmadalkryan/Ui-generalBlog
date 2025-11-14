//// connect to api

//import axios from 'axios';

//const API_BASE_URL = 'https://localhost:7148/api';

//const api = axios.create({
//    baseURL: API_BASE_URL,
//    headers: {
//        'Accept': "application/json",
//        'Content-Type': 'application/json',

//    },
//});

//api.interceptors.request.use((config) => {
//    const token = localStorage.getItem('authToken');
//    if (token) {
//        config.headers.Authorization = `Bearer ${token}`;
//    }
//    return config;
//});

//// ãÚÇáÌ ÇáÃÎØÇÁ
//api.interceptors.response.use(
//    response => response,
//    error => {
//        if (error.response && error.response.status === 401) {
//            localStorage.removeItem('authToken');
//            window.location.href = '/login';
//        }
//        return Promise.reject(error);
//    }
//);

//export default api;


// src/api/apiConfig.js
import axios from 'axios';

const API_BASE_URL = 'https://localhost:7148/api'; 

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Accept': "application/json",
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('role');
            localStorage.removeItem('userId');
            localStorage.removeItem('userName');
            localStorage.removeItem('expires');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;