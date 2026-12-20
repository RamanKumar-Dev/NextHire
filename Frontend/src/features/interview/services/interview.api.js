import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

/**
 * @description Generate an interview report based on user self-description, resume PDF, and job description 
 */

export const generateInterviewReport = async (selfDescription, jobDescription, resumeFile) => {
  const formData = new FormData();
  formData.append('selfDescription', selfDescription);
  formData.append('jobDescription', jobDescription);
  if (resumeFile) {
    formData.append('resume', resumeFile);
  }

  const response = await api.post('/api/interview', formData);

  return response.data;
}

/**
 * @description Get the interview report by interview ID 
 */

export const getInterviewReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);
  return response.data;
}

/**
 * @description Get all interview reports for the authenticated user 
 */

export const getAllInterviewReports = async () => {
  const response = await api.get('/api/interview');
  return response.data;
}