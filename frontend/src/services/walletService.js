import API from './api';

export const getWalletDataAPI = async () => {
  const response = await API.get('/wallet/balance');
  return response.data;
};

export const transferMoneyAPI = async (payload) => {
  const response = await API.post('/wallet/transfer', payload);
  return response.data;
};