import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchBranches() {
  const { data } = await api.get('/academics/branches');
  return data.data;
}

export async function fetchSubjects(params = {}) {
  const { data } = await api.get('/academics/subjects', { params });
  return data.data;
}

export async function fetchExamScores(params = {}) {
  const { data } = await api.get('/academics/scores', { params });
  return data.data;
}

export async function createExamScore(payload) {
  const { data } = await api.post('/academics/scores', payload);
  return data.data;
}

export async function deleteExamScore(id) {
  const { data } = await api.delete(`/academics/scores/${id}`);
  return data;
}

export async function fetchHealth() {
  const { data } = await api.get('/health');
  return data;
}

export async function seedDemoData() {
  const { data } = await api.post('/academics/seed-demo');
  return data;
}

export async function fetchAttendance() {
  const { data } = await api.get('/academics/attendance');
  return data.data;
}

export async function fetchNotices() {
  const { data } = await api.get('/academics/notices');
  return data.data;
}

export async function createNotice(payload) {
  const { data } = await api.post('/academics/notices', payload);
  return data.data;
}
