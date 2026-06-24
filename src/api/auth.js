import apiClient from './client';

export const loginUser = (email, password) =>
  apiClient.post('/login', { email, password }).then((res) => res.data);

export const registerUser = (formData) =>
  apiClient.post('/register', formData).then((res) => res.data);

export const logoutUser = () =>
  apiClient.post('/logout').then((res) => res.data);

export const getCurrentUser = () =>
  apiClient.get('/user').then((res) => res.data);

export const getProfile = () =>
  apiClient.get('/profile').then((res) => res.data);

export const updateProfile = (data) =>
  apiClient.put('/profile', data).then((res) => res.data);

export const uploadAvatar = (file) => {
  const formData = new FormData();
  formData.append('avatar', file);

  return apiClient.post('/profile/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((res) => res.data);
};


export const updatePassword = (data) =>
  apiClient.put('/password', data).then((res) => res.data);