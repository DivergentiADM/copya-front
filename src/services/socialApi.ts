// src/services/socialApi.ts
const API_BASE = import.meta.env.VITE_API_BASE_URL;

/** Lee el JWT donde lo guardes */
const getAuthToken = () => localStorage.getItem('token') || '';

/** Construye las cabeceras comunes */
const getHeaders = (isJson: boolean = false) => {
  const headers: Record<string,string> = {
    'Authorization': `Bearer ${getAuthToken()}`,
  };
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
};

export const getSocialAccounts = async () => {
  const res = await fetch(`${API_BASE}/social/accounts`, {
    method: 'GET',
    headers: getHeaders(),
    credentials: 'include'
  });
  if (!res.ok) throw new Error('Error al obtener cuentas');
  return res.json();
};

export const initiateSocialConnection = async (platform: string) => {
  const res = await fetch(`${API_BASE}/social/connect/${platform}/initiate`, {
    method: 'GET',
    headers: getHeaders(),
    credentials: 'include'
  });
  if (!res.ok) throw new Error(`Error iniciando conexión con ${platform}`);
  return res.json(); // { success, data: { authUrl, platform } }
};

export const connectSocialAccount = async (platform: string, credentials: any = {}) => {
  const res = await fetch(`${API_BASE}/social/connect/${platform}`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(credentials),
    credentials: 'include'
  });
  if (!res.ok) throw new Error(`Error al conectar ${platform}`);
  return res.json();
};

export const disconnectSocialAccount = async (platform: string) => {
  const res = await fetch(`${API_BASE}/social/disconnect/${platform}`, {
    method: 'DELETE',
    headers: getHeaders(),
    credentials: 'include'
  });
  if (!res.ok) throw new Error(`Error al desconectar ${platform}`);
  return res.json();
};
