import axios from "axios";

/**
 * Base API URL
 * In development, Vite proxy will redirect /api to http://localhost:5000/api
 */
const API_URL = "/api/items";

/**
 * Get all items
 * @returns {Promise} Array of items
 */
export const getAllItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

/**
 * Get single item by ID
 * @param {string} id - Item ID
 * @returns {Promise} Item object
 */
export const getItemById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

/**
 * Create new item
 * @param {Object} itemData - Item data (title, description)
 * @returns {Promise} Created item
 */
export const createItem = async (itemData) => {
  const response = await axios.post(API_URL, itemData);
  return response.data;
};

/**
 * Update existing item
 * @param {string} id - Item ID
 * @param {Object} itemData - Updated item data
 * @returns {Promise} Updated item
 */
export const updateItem = async (id, itemData) => {
  const response = await axios.put(`${API_URL}/${id}`, itemData);
  return response.data;
};

/**
 * Delete item
 * @param {string} id - Item ID
 * @returns {Promise} Success response
 */
export const deleteItem = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
