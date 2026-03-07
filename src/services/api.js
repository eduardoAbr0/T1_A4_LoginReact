import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

export const loginRequest = async (email, password) => {
    try {
        const response = await axios.post(`${API_URL}/users`, {
            email,
            password,
        });

        return {
            email,
            id: Math.floor(Math.random() * 1000),
        };
    } catch (error) {
        throw error;
    }
};