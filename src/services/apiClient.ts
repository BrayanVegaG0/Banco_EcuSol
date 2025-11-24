//src/services/apiClient.ts
import { useVentanillaStore } from "@/store/useVentanillaStore";

const BASE_URL = import.meta.env.VITE_API_URL;

export const apiClient = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const { token, logout } = useVentanillaStore.getState();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const rawResponse = await response.text();

    // Manejo de sesión expirada (401/403)
    // Evitamos redirigir si estamos en el login
    if ((response.status === 401 || response.status === 403) && !endpoint.includes('/login/ventanilla')) {
      logout();
      window.location.href = '/'; 
      throw new Error('Sesión de empleado expirada.');
    }

    if (!response.ok) {
      let errorMessage = 'Error en el sistema';
      try {
        const errorJson = JSON.parse(rawResponse);
        if (errorJson.message) errorMessage = errorJson.message;
      } catch {
        if (rawResponse) errorMessage = rawResponse;
      }
      throw new Error(errorMessage);
    }

    try {
        return rawResponse ? JSON.parse(rawResponse) : ({} as T);
    } catch {
        return rawResponse as unknown as T;
    }

  } catch (error: any) {
    console.error("API Error:", error);
    throw error; 
  }
};