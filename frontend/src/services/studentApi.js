import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Business Administration',
];

export const STUDENT_STATUSES = ['Active', 'Inactive', 'Graduated', 'Suspended'];

export async function fetchStudents(params = {}) {
  const { data } = await api.get('/students', { params });
  return data;
}

export async function fetchStudentStats() {
  const { data } = await api.get('/students/stats');
  return data;
}

export async function createStudent(payload) {
  const { data } = await api.post('/students', payload);
  return data;
}

export async function updateStudent(id, payload) {
  const { data } = await api.put(`/students/${id}`, payload);
  return data;
}

export async function deleteStudent(id) {
  const { data } = await api.delete(`/students/${id}`);
  return data;
}

export async function downloadStudentsCsv(params = {}) {
  const response = await api.get('/students/export/csv', {
    params,
    responseType: 'blob',
  });
  const url = URL.createObjectURL(new Blob([response.data], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'students.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
