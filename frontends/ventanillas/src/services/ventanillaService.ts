// src/services/ventanillaService.ts
import { apiClient } from "./apiClient";
import { AuthResponse, ResumenClienteDTO, VentanillaOpDTO, InfoCuentaDTO } from "../types";

export const ventanillaService = {
  loginEmpleado: async (usuario: string, clave: string) => {
    return await apiClient<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ usuario, password: clave }),
    });
  },

  buscarClientePorCedula: async (cedula: string) => {
    return await apiClient<ResumenClienteDTO>(`/ventanilla/clientes/${cedula}`);
  },

  validarDestino: async (cuenta: string) => {
    return await apiClient<InfoCuentaDTO>(`/ventanilla/cuentas/validar/${cuenta}`);
  },

  operar: async (tipo: 'DEPOSITO' | 'RETIRO' | 'TRANSFERENCIA', datos: VentanillaOpDTO) => {
    return await apiClient<string>(`/ventanilla/operaciones`, {
      method: 'POST',
      body: JSON.stringify({ ...datos, tipoOperacion: tipo })
    });
  },

  // --- ADMIN ---
  
  cambiarEstadoCuenta: async (cuenta: string, estado: string) => {
    // Normalizamos el estado
    const s = estado.toUpperCase();
    const esInactiva = s.startsWith('IN') || s === 'FALSE';
    const finalEstado = esInactiva ? 'INACTIVA' : 'ACTIVA';
    
    // POST al endpoint del controlador de ventanilla
    return await apiClient<string>(`/ventanilla/cuenta/estado?cuenta=${cuenta}&estado=${finalEstado}`, { 
        method: 'POST' 
    });
  },

  cambiarEstadoCliente: async (cedula: string, estado: string) => {
    const s = estado.toUpperCase();
    const esInactivo = s.startsWith('IN') || s === 'FALSE';
    const finalEstado = esInactivo ? 'INACTIVO' : 'ACTIVO';
    
    return await apiClient<string>(`/ventanilla/cliente/estado?cedula=${cedula}&estado=${finalEstado}`, { 
        method: 'POST' 
    });
  },

  activarCuenta: async (numeroCuenta: string) => {
    return await apiClient<string>(`/ventanilla/activar-cuenta/${numeroCuenta}`, { 
        method: 'POST' 
    });
  },

  eliminarCuenta: async (numeroCuenta: string) => {
    return await apiClient<string>(`/ventanilla/cuenta/${numeroCuenta}`, { 
        method: 'DELETE' 
    });
  }
};