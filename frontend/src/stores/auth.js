import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    isLoading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.user?.user_role === 'admin',
    userName: (state) => state.user?.user_name || 'Convidado'
  },

  actions: {
    async login(email, password) {
      this.isLoading = true;
      this.error = null;
      try {
        const response = await api.post('/auth/login', { email, password });
        const userData = response.data.data;

        this.user = userData;
        localStorage.setItem('user', JSON.stringify(userData));
        
        return userData;
      } catch (err) {
        this.error = err.message || 'Falha ao realizar login';
        throw err;
      } finally {
        this.isLoading = false;
      }
    },

    logout() {
      this.user = null;
      localStorage.removeItem('user');
      // O redirecionamento é lidado pela View ou pelo interceptor 401
    }
  }
});
