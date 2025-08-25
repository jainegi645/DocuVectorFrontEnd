import axios from 'axios';
import { API_BASE_URL, ENDPOINTS } from '../../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const ingestPDF = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post(ENDPOINTS.INGEST, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const queryPDF = async (query) => {
  const response = await api.post(ENDPOINTS.QUERY, { query });
  return response.data;
};

// Example GET (future-proofing)
export const getPDFList = async () => {
  const response = await api.get('/pdfs'); // Hypothetical endpoint
  return response.data;
};