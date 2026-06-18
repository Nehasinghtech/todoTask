import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "https://todotask-rd7c.onrender.com/api/tasks";

const getErrorMessage = (error) =>
  error.response?.data?.message || "Something went wrong. Please try again.";

export const taskApi = {
  async getAll(params = {}) {
    try {
      const response = await axios.get(API_URL, { params });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error), { cause: error });
    }
  },

  async create(task) {
    try {
      const response = await axios.post(API_URL, task);
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error), { cause: error });
    }
  },

  async update(id, task) {
    try {
      const response = await axios.put(`${API_URL}/${id}`, task);
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error), { cause: error });
    }
  },

  async remove(id) {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error), { cause: error });
    }
  },
};
