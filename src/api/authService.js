
//import api from './apiConfig';

//export const register = async (username, email, password, confirmpassword) => {
//    try {
//        const response = await api.post('/Authentication/Register', {
//            UserName: username,
//            Email: email, // áÇÍÙ: ÞãÊ ÈÊÕÍíÍ ÎØÃ ÅãáÇÆí ãä Emial Åáì Email
//            Password: password,
//            ConfirmPassword: confirmpassword
//        });

//        // áÇ ÊÞã ÈÊÎÒíä ÇáÊæßä åäÇ¡ ÇÊÑß åÐå ÇáãåãÉ ááæÇÌåÉ
//        return response.data;
//    } catch (error) {
//        console.error('register Api error ', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

//export const login = async (email, password) => {
//    try {
//        const response = await api.post('/Authentication/Login', {
//            Email: email, // áÇÍÙ: ÞãÊ ÈÊÕÍíÍ ÎØÃ ÅãáÇÆí ãä Emial Åáì Email
//            Password: password
//        });

//        if (response.data.Data?.Token) {
//            // ÊÎÒíä ÇáÈíÇäÇÊ Ýí localStorage ÈÚÏ ÊÓÌíá ÇáÏÎæá ÇáäÇÌÍ
//            localStorage.setItem('authToken', response.data.Data.Token);
//            localStorage.setItem('userId', response.data.Data.User.Id);
//            localStorage.setItem('role', response.data.Data.User.Role);
//            localStorage.setItem('userName', response.data.Data.User.UserName);
//            localStorage.setItem('expires', response.data.Data.Expires);
//        }
//        return response.data;
//    } catch (error) {
//        console.error('login Api error ', error.response?.data || error.message);
//        throw error.response?.data || error;
//    }
//};

//export const logout = async () => {
//    try {
//        // ÇÓÊÏÚÇÁ ÇáÜ API áÊÓÌíá ÇáÎÑæÌ ãä ÌåÉ ÇáÎÇÏã
//        const response = await api.post('/Authentication/Logout');
//        return response.data;
//    } catch (error) {
//        console.error('logout Api error ', error.response?.data || error.message);
//        // ÍÊì áæ ÝÔá ÇáØáÈ¡ íÌÈ Ãä äßãá ÚãáíÉ ÊÓÌíá ÇáÎÑæÌ ãä ØÑÝ ÇáÚãíá
//        throw error.response?.data || error;
//    }
//};


import api from './apiConfig';

export const register = async (username, email, password, confirmpassword) => {
    try {
        const response = await api.post('/Authentication/Register', {
            UserName: username,
            Email: email,
            Password: password,
            ConfirmPassword: confirmpassword
        });

        return response.data;
    } catch (error) {
        console.error('Register API error:', error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const login = async (email, password) => {
    try {
        const response = await api.post('/Authentication/Login', {
            Email: email,
            Password: password
        });

        if (response.data.Data?.Token) {
            // ÊÎÒíä ÇáÈíÇäÇÊ Ýí localStorage ÈÚÏ ÊÓÌíá ÇáÏÎæá ÇáäÇÌÍ
            localStorage.setItem('authToken', response.data.Data.Token);
            localStorage.setItem('userId', response.data.Data.User.Id);
            localStorage.setItem('role', response.data.Data.User.Role);
            localStorage.setItem('userName', response.data.Data.User.UserName);
            localStorage.setItem('expires', response.data.Data.Expires);
        }
        return response.data;
    } catch (error) {
        console.error('Login API error:', error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const logout = async () => {
    try {
        // ÊäÙíÝ localStorage ÃæáÇð
        localStorage.removeItem('authToken');
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
        localStorage.removeItem('userName');
        localStorage.removeItem('expires');

        // ãÍÇæáÉ ÇÓÊÏÚÇÁ API ÊÓÌíá ÇáÎÑæÌ (ÇÎÊíÇÑí)
        const response = await api.post('/Authentication/Logout');
        return response.data;
    } catch (error) {
        console.error('Logout API error:', error.response?.data || error.message);
        // ÍÊì áæ ÝÔá ÇáØáÈ¡ äßãá ÚãáíÉ ÊÓÌíá ÇáÎÑæÌ ãä ØÑÝ ÇáÚãíá
        throw error.response?.data || error;
    }
};


export const getAllUers = async () => {
    try {
        const response = await api.get('/Authentication/GetAllUsers');
        console.log('user data:', response.data.Data);
        return response.data;
    } catch (error) {

        console.error("Error fetching all user:", error);
        throw error;
    }
};







export const updateUserRole = async (userId,role) => {


    try {
        const response = await api.put('/Authentication/UpdateRole', {
            Id:userId,
            Role:role
        });
        return response.data;
    }
    catch (error) {
        console.error("updata role failed ", error.response.data);
    }







};