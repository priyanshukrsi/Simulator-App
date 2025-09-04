// src/api.js
import axios from 'axios';

const API_BASE = "http://localhost:8000";

export const solvePDE = async (params) => {
  const res = await axios.post(`${API_BASE}/solve`, params);
  return res.data.solution;  // 2D array [time][space]
};
