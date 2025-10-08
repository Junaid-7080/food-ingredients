import api from './api';

export const generateQRCode = async (data) => {
  const response = await api.post('/qr/generate', { data });
  return response.data;
};

export const verifyQRCode = async (qrData) => {
  const response = await api.post('/qr/verify', { data: qrData });
  return response.data;
};