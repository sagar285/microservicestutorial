const httpClient = require('../utils/httpClient');

const getUserById = async (id) => {
    try{
        const response = await httpClient.get(`${process.env.AUTH_SERVICE_URL}/getUserById/${id}`);
        return response.data;
    }catch(error){
        console.error('Error fetching user:', error);
        throw error;
    }
}

module.exports = { getUserById };