import axios from "axios";

const API_URL = "http://10.253.215.81:5000/api/products";

// use your PC's IP instead of localhost

export const getProducts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addProduct = async (data: any) => {
  const res = await axios.post(API_URL, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateProduct = async (id: any, data: any) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteProduct = async (id: any) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
