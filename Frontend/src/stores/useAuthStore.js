import { create } from 'zustand';
import API from '../api/api';

const useAuthStore = create((set, get) => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    setAuth: (token, user) => {
        localStorage.setItem('token', token);
        localStorage. setItem('user', JSON.stringify(user));
        API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        set({ token, user});
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete API.defaults.headers.common['Authorization'];
        set({ token: null, user: null});
    }
}));

export default useAuthStore;
