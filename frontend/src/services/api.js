import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getStudents: () => api.get('/admin/students'),
  getUnassignedStudents: () => api.get('/admin/students/unassigned'),
  addStudent: (data) => api.post('/admin/students', data),
  importStudents: (students) => api.post('/admin/students/import', { students }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getFaculty: () => api.get('/admin/faculty'),
  addFaculty: (data) => api.post('/admin/faculty', data),
  getProjects: () => api.get('/admin/projects'),
  addProject: (data) => api.post('/admin/projects', data),
  updateProject: (id, data) => api.put(`/admin/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`),
  getGroups: () => api.get('/admin/groups'),
  createGroup: (data) => api.post('/admin/groups', data),
  updateGroup: (id, data) => api.put(`/admin/groups/${id}`, data),
  deleteGroup: (id) => api.delete(`/admin/groups/${id}`),
  removeStudentFromGroup: (gid, sid) => api.put(`/admin/groups/${gid}/remove-student/${sid}`),
  getPhases: (projectId) => api.get('/admin/phases', { params: projectId ? { projectId } : {} }),
  addPhase: (data) => api.post('/admin/phases', data),
  uploadSample: (phaseId, file) => {
    const fd = new FormData();
    fd.append('document', file);
    return api.post(`/admin/phases/${phaseId}/sample`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

export const facultyAPI = {
  getDashboard: () => api.get('/faculty/dashboard'),
  getBatches: (year) => api.get('/faculty/batches', { params: year ? { year } : {} }),
  getPhases: (projectId) => api.get(`/faculty/phases/${projectId}`),
  getReports: (phaseId) => api.get(`/faculty/reports/${phaseId}`),
  evaluateReport: (reportId, data) => api.put(`/faculty/reports/${reportId}/evaluate`, data),
  uploadFeedback: (reportId, file) => {
    const fd = new FormData();
    fd.append('feedbackFile', file);
    return api.post(`/faculty/reports/${reportId}/feedback-file`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  getBatchMarks: (groupId) => api.get(`/faculty/marks/${groupId}`),
};

export const studentAPI = {
  getDashboard: () => api.get('/student/dashboard'),
  getGroup: () => api.get('/student/group'),
  getPhases: () => api.get('/student/phases'),
  submitReport: (phaseId, file) => {
    const fd = new FormData();
    fd.append('report', file);
    fd.append('phaseId', phaseId);
    return api.post('/student/reports', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  getReports: () => api.get('/student/reports'),
  getMarks: () => api.get('/student/marks'),
};

export const aiAPI = {
  sendCommand: (message) => api.post('/ai/command', { message }),
  getThemes: () => api.get('/ai/themes'),
};

export const notificationAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
  remove: (id) => api.delete(`/notifications/${id}`),
};

export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getActivity: (params) => api.get('/analytics/activity', { params }),
  search: (q) => api.get('/analytics/search', { params: { q } }),
};

export default api;
