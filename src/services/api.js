import axios from 'axios';

// Create Axios instance with base URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Health analysis endpoints
 */

// Analyze symptoms and get health risk assessment
export async function analyzeSymptoms(symptomData) {
  try {
    const response = await apiClient.post('/health/analyze-symptoms', symptomData);
    return response.data;
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    throw error;
  }
}

// Get disease predictions based on symptoms
export async function predictDiseases(symptoms) {
  try {
    const response = await apiClient.post('/health/predict-diseases', { symptoms });
    return response.data;
  } catch (error) {
    console.error('Error predicting diseases:', error);
    throw error;
  }
}

// Get health recommendations
export async function getHealthRecommendations(healthData) {
  try {
    const response = await apiClient.post('/health/recommendations', healthData);
    return response.data;
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    throw error;
  }
}

/**
 * User endpoints
 */

// Get user health history
export async function getUserHealthHistory(userId) {
  try {
    const response = await apiClient.get(`/users/${userId}/history`);
    return response.data;
  } catch (error) {
    console.error('Error fetching health history:', error);
    throw error;
  }
}

// Save health assessment result
export async function saveHealthAssessment(userId, assessmentData) {
  try {
    const response = await apiClient.post(`/users/${userId}/assessment`, assessmentData);
    return response.data;
  } catch (error) {
    console.error('Error saving assessment:', error);
    throw error;
  }
}

/**
 * Food recommendations
 */

export async function getFoodRecommendations(healthCondition) {
  try {
    const response = await apiClient.get(`/recommendations/food/${healthCondition}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching food recommendations:', error);
    throw error;
  }
}

export default apiClient;
