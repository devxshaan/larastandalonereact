import apiClient from './client';

export const getPlans = () =>
  apiClient.get('/plans').then((res) => res.data);

export const initiateCheckout = (planKey) =>
  apiClient.post(`/checkout/${planKey}`).then((res) => res.data);