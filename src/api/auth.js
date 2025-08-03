import axios from 'axios';
const URL = import.meta.env.VITE_API_URL;

export const signup = (data) => axios.post(`${URL}/signup`, data);
export const login = (data) => axios.post(`${URL}/login`, data);
