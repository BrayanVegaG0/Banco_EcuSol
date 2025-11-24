//VENTANILLA: src/types/index.ts

// --- AUTH ---
export interface AuthResponse {
  token: string;
  nombreSucursal?: string;
  sucursalId?: number;
}

export interface Usuario {
  sub: string; 
  userId: number;
  nombre?: string;
}

// --- MODELOS ---
export interface CuentaDTO {
  cuentaId: number;
  numeroCuenta: string;
  saldo: number;
  estado: string;
  tipoCuentaId: number;
  tipoTexto?: string; 
}

// Para la lista de cuentas en ventanilla
export interface CuentaResumenDTO {
  numeroCuenta: string;
  tipo: string;
  saldo: number;
  estado: string;
}

// Info completa del cliente en Ventanilla
export interface ResumenClienteDTO {
  nombres: string;
  cedula: string;
  email: string;
  estado: string; // 'ACTIVA' | 'INACTIVA'
  cuentas: CuentaResumenDTO[];
}

export interface InfoCuentaDTO {
  numeroCuenta: string;
  titular: string;
  saldo: number;
  tipo: string;
}

export interface MovimientoDTO {
  fecha: string;
  tipo: 'C' | 'D';
  monto: number;
  saldoNuevo: number;
  descripcion?: string; 
}

export interface DestinatarioDTO {
  numeroCuenta: string;
  nombreTitular: string;
  cedulaParcial: string;
}

// --- REQUESTS ---
export interface TransferenciaRequest {
  cuentaOrigen: string;
  cuentaDestino: string;
  monto: number;
  descripcion: string;
}

export interface VentanillaOpDTO {
  numeroCuentaOrigen: string;
  numeroCuentaDestino?: string;
  monto: number;
  descripcion: string;
}

// Compatibilidad
export type Cuenta = CuentaDTO;
export type Movimiento = MovimientoDTO;