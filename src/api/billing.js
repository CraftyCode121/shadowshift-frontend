import api from './axios';

export const billingAPI = {
  getSubscription: async () => {
    const response = await api.get('/billing/my-subscription');
    return response.data;
  },
};