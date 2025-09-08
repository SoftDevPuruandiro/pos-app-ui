// Interfaz para las credenciales de autenticación
export interface AuthCredentials {
  username: string;
  password: string;
}

// Interfaz para la respuesta de autenticación de la API
export interface AuthResponse {
  status: boolean;
  message?: string;
  error?: string;
  access_token?: string;
  token_type?: string;
}

// Interfaz para el usuario (User)
export interface User {
  id: number;
  name: string;
  username: string;
  created_at?: string;
  updated_at?: string;
}

// Interfaz para el producto (Producto)
export interface Producto {
  id?: number;
  codigo: string;
  nombre: string;
  precio_compra: number;
  precio_venta: number;
  stock: number;
  activo: boolean;
  created_at?: string;
  updated_at?: string;
}

// Interfaz para los detalles de la venta (VentaDetalle)
export interface VentaDetalle {
  id?: number;
  venta_id: number;
  producto_id: number;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
  created_at?: string;
  updated_at?: string;
}

// Interfaz para la venta (Venta)
// Incluye las relaciones 'usuario' y 'detalles'.
export interface Venta {
  id?: number;
  fecha: string;
  total: number;
  metodo_pago: string;
  usuario_id: number;
  created_at?: string;
  updated_at?: string;
  usuario?: User;
  detalles?: VentaDetalle[];
}

// Interfaz para el corte de caja (CorteCaja)
// Incluye la relación 'usuario'.
export interface CorteCaja {
  id?: number;
  fecha: string;
  usuario_id: number;
  total_efectivo: number;
  total_tarjeta: number;
  total_transferencia: number;
  observaciones?: string;
  created_at?: string;
  updated_at?: string;
  usuario?: User;
}

/**
 * Interface para la estructura de la respuesta de la API de totales.
 */
interface TotalesDelSistema {
  total_efectivo_sistema: number;
  total_tarjeta_sistema: number;
  total_transferencia_sistema: number;
  total_ventas_sistema: number;
}
