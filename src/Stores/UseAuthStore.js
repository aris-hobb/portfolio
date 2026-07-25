// src/Stores/UseAuthStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

const storeConfig = (set) => ({
    /** @type {User | null} */
    user: null,
    isAuthenticated: false,
    token: null,

    login: (userData, token) => set({ user: userData, isAuthenticated: true, token }, false, 'auth/login'), 
    logout: () => set({ user: null, isAuthenticated: false, token: null }, false, 'auth/logout'),
});

const UseAuthStore = create(
    persist(
        process.env.NODE_ENV !== 'production'
        ? devtools(storeConfig, { name: 'AuthStore' })
        : storeConfig,
        {
        name: 'auth-storage',
        partialize: (state) => ({ token: state.token, user: state.user }),
        }
    )
);

export default UseAuthStore;