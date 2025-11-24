//src/services/ventanillaService.ts
import { apiClient } from "./apiClient";
import { AuthResponse, VentanillaOpDTO, InfoCuentaDTO, ResumenClienteDTO } from "@/types";
import { useVentanillaStore } from "@/store/useVentanillaStore";

export const ventanillaService = {
  loginEmpleado: async (usuario: string, clave: string) => {
    return await apiClient<AuthResponse>('/auth/login/ventanilla', {
      method: 'POST',
      body: JSON.stringify({ usuario, password: clave }),
    });
  },

  buscarClientePorCedula: async (cedula: string) => {
    return await apiClient<ResumenClienteDTO>(`/ventanilla/buscar-cliente/${cedula}`, { method: 'GET' });
  },
  
  validarDestino: async (cuenta: string) => {
    return await apiClient<InfoCuentaDTO>(`/ventanilla/validar-destino/${cuenta}`, { method: 'GET' });
  },

  obtenerInfoCuenta: async (numeroCuenta: string) => {
    return await apiClient<InfoCuentaDTO>(`/ventanilla/info/${numeroCuenta}`, { method: 'GET' });
  },

  activarCuenta: async (numeroCuenta: string) => {
    return await apiClient<string>(`/ventanilla/activar-cuenta/${numeroCuenta}`, {
      method: 'POST'
    });
  },

  // === CORRECCIÓN DEFINITIVA: Lógica de detección de estado ===
  
  // CUENTAS (FEMENINO: ACTIVA / INACTIVA)
  cambiarEstadoCuenta: async (
    cuenta: string,
    estado: string // Puede venir 'ACTIVA', 'ACTIVO', 'INACTIVA', 'INACTIVO'
  ) => {
    const s = estado.toUpperCase();
    // Si empieza por "IN" (ej: INACTIVA) o es FALSE -> Es INACTIVA
    const esInactiva = s.startsWith('IN') || s === 'FALSE';
    const finalEstado = esInactiva ? 'INACTIVA' : 'ACTIVA';
    
    return await apiClient<string>(`/ventanilla/cuenta/estado?cuenta=${cuenta}&estado=${finalEstado}`, { method: 'POST' });
  },

  // CLIENTES (MASCULINO: ACTIVO / INACTIVO)
  cambiarEstadoCliente: async (
    cedula: string,
    estado: string // Puede venir 'ACTIVA', 'ACTIVO', 'INACTIVA', 'INACTIVO'
  ) => {
    const s = estado.toUpperCase();
    // Si empieza por "IN" (ej: INACTIVO) o es FALSE -> Es INACTIVO
    const esInactivo = s.startsWith('IN') || s === 'FALSE';
    const finalEstado = esInactivo ? 'INACTIVO' : 'ACTIVO';

    return await apiClient<string>(`/ventanilla/cliente/estado?cedula=${cedula}&estado=${finalEstado}`, { method: 'POST' });
  },

  eliminarCuenta: async (numeroCuenta: string) => {
    return await apiClient<string>(`/ventanilla/cuenta/${numeroCuenta}`, { method: 'DELETE' });
  },

  operar: async (tipo: 'DEPOSITO' | 'RETIRO' | 'TRANSFERENCIA', datos: VentanillaOpDTO) => {
    const sucursalId = useVentanillaStore.getState().sucursalId || 1;
    return await apiClient<string>(`/ventanilla/operar/${tipo}?sucursalId=${sucursalId}`, {
      method: 'POST',
      body: JSON.stringify(datos)
    });
  }
};