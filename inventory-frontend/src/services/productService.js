// src/services/productService.js
import axios from "axios";

const API = "http://localhost:5000/api/products";

export const getProducts = () => axios.get(API);
export const createProduct = (data) => axios.post(API, data);
export const deleteProduct = (id) => axios.delete(`${API}/${id}`);