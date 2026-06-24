import apiClient from './client';

export const getActiveSubscription = () =>
  apiClient.get('/my-active-subscription').then((res) => res.data);

export const getOrders = () =>
  apiClient.get('/my-orders').then((res) => res.data);

export const getPayments = () =>
  apiClient.get('/my-payments').then((res) => res.data);

export const getSubscriptions = () =>
  apiClient.get('/my-subscriptions').then((res) => res.data);

export const getInvoices = () =>
  apiClient.get('/my-invoices').then((res) => res.data);

export const requestRefund = (paymentId) =>
  apiClient.post(`/payments/${paymentId}/refund-request`).then((res) => res.data);