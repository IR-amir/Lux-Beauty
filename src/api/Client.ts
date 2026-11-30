import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' }
});

export async function getShopData() {
  const res = await axios.get('/public/Data/JSON/Productes.json');
  return res.data;
}

export async function findUser(email: string) {
  const res = await api.get(`/User?email=${email}`);
  return res.data?.[0] || null;
}