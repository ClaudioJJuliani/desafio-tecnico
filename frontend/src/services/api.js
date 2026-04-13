import axios from 'axios';
import router from '../router';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para requisições
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.user_role) {
    config.headers['x-user-role'] = user.user_role;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor para respostas (Tratamento de Erros)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se erro 401 (Unauthorized), redireciona para login
    if (error.response && error.response.status === 401) {
      console.warn('Sessão expirada ou não autorizado. Redirecionando para login...');
      
      // Limpar localStorage/Store se necessário (será implementado na Fase 2)
      // localStorage.removeItem('user');
      
      router.push({ name: 'login' });
    }

    // Retorna o erro padronizado do backend para ser tratado na View
    return Promise.reject(error.response?.data?.error || { 
      message: 'Erro de conexão com o servidor',
      type: 'CONNECTION_ERROR'
    });
  }
);

export default api;
