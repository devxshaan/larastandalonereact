import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

let loadingBarRef = null;
export const setLoadingBarRef = (ref) => {
  loadingBarRef = ref;
};

let activeRequests = 0;

const startLoading = () => {
  activeRequests++;
  if (activeRequests === 1) {
    loadingBarRef?.current?.continuousStart();
  }
};

const stopLoading = () => {
  activeRequests = Math.max(0, activeRequests - 1);
  if (activeRequests === 0) {
    loadingBarRef?.current?.complete();
  }
};

apiClient.interceptors.request.use((config) => {
  startLoading();
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    stopLoading();
    return response;
  },
  (error) => {
    stopLoading();
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;