import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api',
});

function authHeader(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export async function userRegisterAPI(email: string, password: string) {
  await axiosClient.post('/auth/register', { email, password });
}

export async function userLoginAPI(email: string, password: string) {
  const response = await axiosClient.post('/auth/login', { email, password });
  return response.data.data?.token as string | null;
}

export async function fetchFilesAPI(token: string, index: number) {
  const response = await axiosClient.get(`/files?index=${index}`, { headers: authHeader(token) });
  const { files, pageCount, pageIndex, totalCount } = response.data.data;
  return { files, pageCount, pageIndex, totalCount };
}

export async function uploadFileAPI(file: File, token: string) {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await axiosClient.post('/upload', formData, {
    headers: { ...authHeader(token), 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
}
